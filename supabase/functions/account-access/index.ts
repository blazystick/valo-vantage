import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { checkAccountEntitlement, readAccountBan, checkAuthSessionActive } from "../_shared/maintenance.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://blazystick.github.io",
  "Vary": "Origin",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.headers.get("Origin") && req.headers.get("Origin") !== "https://blazystick.github.io") return json({ error: "Origin not allowed." }, 403);
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);
  const requestBody = await req.json().catch(() => ({}));
  const authorization = req.headers.get("Authorization") || "";
  const url = Deno.env.get("SUPABASE_URL") || "";
  const anon = Deno.env.get("SUPABASE_ANON_KEY") || "";
  if (!authorization.startsWith("Bearer ") || !url || !anon) return json({ error: "Login required." }, 401);
  try {
    const tokenPart = authorization.slice(7).split(".")[1] || "";
    let tokenUserId = "";
    try {
      const normalized = tokenPart.replace(/-/g, "+").replace(/_/g, "/");
      const claims = JSON.parse(atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=")));
      tokenUserId = String(claims.sub || "");
    } catch { return json({ error: "Session token is invalid." }, 401); }
    if (!/^[0-9a-f-]{36}$/i.test(tokenUserId)) return json({ error: "Session token is invalid." }, 401);
    const sessionActive = await checkAuthSessionActive(url, authorization, tokenUserId);
    if (sessionActive === null) return json({ status: "unavailable" }, 503);
    if (!sessionActive) {
      // A revoked token's decoded subject is not proof of identity. Preserve the
      // generic ban screen, but never disclose the ban reason or expiry to it.
      const revokedBan = await readAccountBan(url, tokenUserId);
      if (revokedBan.status === "unavailable") return json({ status: "unavailable" }, 503);
      if (revokedBan.status === "banned") return json({ status: "banned" });
      return json({ status: "kicked" });
    }

    const earlyBan = await readAccountBan(url, tokenUserId);
    if (earlyBan.status === "unavailable") return json({ status: "unavailable" }, 503);
    if (earlyBan.status === "banned") return json({ status: "banned", reason: earlyBan.reason, banned_until: earlyBan.bannedUntil });

    const client = createClient(url, anon, { global: { headers: { Authorization: authorization } }, auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await client.auth.getUser();
    if (error || !data.user) {
      // Check the durable server-side ban marker after Auth revokes the refresh session.
      const fallbackBan = await readAccountBan(url, tokenUserId);
      if (fallbackBan.status === "banned") return json({ status: "banned", reason: fallbackBan.reason, banned_until: fallbackBan.bannedUntil });
      if (fallbackBan.status === "unavailable") return json({ status: "unavailable" }, 503);
      return json({ error: "Session invalid." }, 401);
    }
    if (data.user.id !== tokenUserId) return json({ error: "Session subject mismatch." }, 401);
    const ban = await readAccountBan(url, data.user.id);
    if (ban.status === "unavailable") return json({ status: "unavailable" }, 503);
    if (ban.status === "banned") return json({ status: "banned", reason: ban.reason, banned_until: ban.bannedUntil });
    if (requestBody?.action === "accept-resume") {
      let serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
      try {
        const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
        if (typeof secretKeys.default === "string") serviceRoleKey = secretKeys.default;
      } catch { /* Fall back to the legacy service-role key. */ }
      if (!serviceRoleKey) return json({ error: "Secure account RPC credentials are not configured." }, 503);
      const serviceHeaders: Record<string, string> = {
        apikey: serviceRoleKey,
        ...(!serviceRoleKey.startsWith("sb_secret_") ? { Authorization: "Bearer " + serviceRoleKey } : {}),
        "Content-Type": "application/json",
      };
      const acceptedResponse = await fetch(url + "/rest/v1/rpc/accept_vantage_key_resume", {
        method: "POST",
        headers: serviceHeaders,
        body: JSON.stringify({ p_user_id: data.user.id }),
        signal: AbortSignal.timeout(10000),
      });
      if (!acceptedResponse.ok) return json({ error: "KEY acknowledgement could not be saved." }, 503);
      return json({ accepted: await acceptedResponse.json() === true });
    }
    const access = await checkAccountEntitlement(url, data.user.id);
    if (access.status === "unavailable") return json({ status: "unavailable" }, 503);
    if (access.status === "paused") return json({ status: "paused" });
    if (access.status === "resume_required") return json({ status: "resume_required" });
    if (access.status === "expired" || access.status === "revoked") return json({ status: access.status });
    return json({ status: access.status });
  } catch {
    return json({ status: "unavailable" }, 503);
  }
});
