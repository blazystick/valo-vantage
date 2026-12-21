import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { checkAccountEntitlement, readAccountBan } from "../_shared/maintenance.ts";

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
  const authorization = req.headers.get("Authorization") || "";
  const url = Deno.env.get("SUPABASE_URL") || "";
  const anon = Deno.env.get("SUPABASE_ANON_KEY") || "";
  if (!authorization.startsWith("Bearer ") || !url || !anon) return json({ error: "Login required." }, 401);
  try {
    const tokenPart = authorization.slice(7).split(".")[1] || "";
    let tokenUserId = "";
    let issuedAt = 0;
    try {
      const normalized = tokenPart.replace(/-/g, "+").replace(/_/g, "/");
      const claims = JSON.parse(atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=")));
      tokenUserId = String(claims.sub || "");
      issuedAt = Number(claims.iat || 0) * 1000;
    } catch { return json({ error: "Session token is invalid." }, 401); }
    if (!/^[0-9a-f-]{36}$/i.test(tokenUserId)) return json({ error: "Session token is invalid." }, 401);
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || (() => {
      try {
        const parsed = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
        return typeof parsed.default === "string" ? parsed.default : "";
      } catch { return ""; }
    })();
    if (!serviceKey) return json({ status: "unavailable" }, 503);
    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: latestKick, error: kickError } = await admin.from("admin_audit_logs").select("created_at")
      .eq("target_user_id", tokenUserId).eq("action", "kick").order("created_at", { ascending: false }).limit(1).maybeSingle();
    if (kickError) return json({ status: "unavailable" }, 503);
    if (latestKick?.created_at && Date.parse(latestKick.created_at) > issuedAt) return json({ status: "kicked" });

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
    const access = await checkAccountEntitlement(url, data.user.id);
    if (access.status === "unavailable") return json({ status: "unavailable" }, 503);
    if (access.status === "expired" || access.status === "revoked") return json({ status: access.status });
    return json({ status: access.status });
  } catch {
    return json({ status: "unavailable" }, 503);
  }
});
