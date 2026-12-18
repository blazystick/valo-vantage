import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});

async function verifyTurnstile(token: string, expectedAction: string): Promise<boolean> {
  const secret = Deno.env.get("TURNSTILE_SECRET_KEY") || "";
  if (!secret || !token || token.length > 2048) return false;
  try {
    const form = new URLSearchParams({ secret, response: token });
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method:"POST", headers:{"Content-Type":"application/x-www-form-urlencoded"}, body:form, signal:AbortSignal.timeout(10000) });
    if (!response.ok) return false;
    const result = await response.json();
    return result.success === true && result.hostname === "blazystick.github.io" && result.action === expectedAction;
  } catch { return false; }
}

async function hashIp(ip: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ip));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function requestIp(req: Request): string {
  const cloudflareIp = req.headers.get("cf-connecting-ip")?.trim();
  const forwardedChain = req.headers.get("x-forwarded-for")?.split(",").map((part) => part.trim()).filter(Boolean);

  const candidate = cloudflareIp || forwardedChain?.at(-1) || req.headers.get("x-real-ip") || "";
  return candidate.trim().toLowerCase();
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  try {
    const url = Deno.env.get("SUPABASE_URL") || "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    const hashSecret = Deno.env.get("IP_HASH_SECRET") || "";

    const body = await req.json().catch(() => ({}));
    const action = String(body.action || "");

    // A first-visit challenge only needs the Turnstile secret; do not make it
    // depend on authentication, service-role, or IP-hashing configuration.
    if (action === "site-verify") {
      const verified = await verifyTurnstile(String(body.turnstileToken || ""), "site_visit");
      return verified
        ? json({ verified: true })
        : json({ error: "Cloudflare verification was rejected. Please retry." }, 403);
    }

    if (!url || !anonKey || !serviceKey || !hashSecret) {
      return json({ error: "Authentication gateway is not configured." }, 500);
    }

    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const username = String(body.username || "");

    if (!["login", "register"].includes(action) || !email || !password) {
      return json({ error: "Invalid authentication request." }, 400);
    }
    if (action === "register" && !(await verifyTurnstile(String(body.turnstileToken || ""), "register"))) return json({ error: "Security verification failed. Please try again." }, 403);

    const ip = requestIp(req);
    const ipHash = ip ? await hashIp(ip, hashSecret) : "";
    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

    let adminSharedIp = false;
    if (ipHash) {
      const { data: adminIds, error: adminIdsError } = await admin.from("admin_users").select("user_id");
      if (adminIdsError) return json({ error: "Admin IP exemptions could not be checked." }, 500);
      const ids = (adminIds || []).map((row) => row.user_id);
      if (ids.length) {
        const { data: adminRows, error: adminLookupError } = await admin
          .from("account_ip_history").select("user_id").eq("ip_hash", ipHash).in("user_id", ids).limit(1);
        if (adminLookupError) return json({ error: "IP access could not be checked." }, 500);
        adminSharedIp = !!adminRows?.length;
      }
    }

    if (ipHash && !adminSharedIp) {
      const { data: bans, error: banLookupError } = await admin
        .from("ip_bans")
        .select("banned_until, reason")
        .eq("ip_hash", ipHash)
        .or("banned_until.is.null,banned_until.gt." + new Date().toISOString())
        .order("created_at", { ascending: false })
        .limit(1);
      if (banLookupError) return json({ error: "IP ban status could not be checked." }, 500);
      if (bans?.length) {
        return json({
          code: "IP_BANNED",
          error: "This network address is blocked.",
          banned_until: bans[0].banned_until,
          reason: bans[0].reason || "",
        }, 403);
      }
    }

    const endpoint = action === "register"
      ? url + "/auth/v1/signup"
      : url + "/auth/v1/token?grant_type=password";
    const authPayload = action === "register"
      ? { email, password, data: { username } }
      : { email, password };

    const authResponse = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: anonKey },
      body: JSON.stringify(authPayload),
    });
    const authData = await authResponse.json().catch(() => ({}));

    if (!authResponse.ok) {
      const authErrorText = String(authData.msg || authData.message || authData.error_description || authData.error || "");
      const authErrorCode = String(authData.code || authData.error || "");
      if (action === "login" && /banned|ban/i.test(authErrorText + " " + authErrorCode)) {
        const { data: profile } = await admin.from("profiles")
          .select("id, username").ilike("username", username).maybeSingle();
        let bannedUntil: string | null = null;
        let accountUsername = username;
        let reason = "";
        if (profile?.id) {
          accountUsername = profile.username || username;
          const { data: account } = await admin.auth.admin.getUserById(profile.id);
          bannedUntil = account?.user?.banned_until || null;
          const { data: logs } = await admin.from("admin_audit_logs")
            .select("reason").eq("target_user_id", profile.id).eq("action", "ban")
            .order("created_at", { ascending: false }).limit(1);
          reason = logs?.[0]?.reason || "";
        }
        return json({
          code: "ACCOUNT_BANNED",
          error: "This account is banned.",
          username: accountUsername,
          reason,
          banned_until: bannedUntil,
        }, 403);
      }
      return json({
        error: authData.msg || authData.message || authData.error_description || authData.error || "Authentication failed.",
        code: authData.code || authData.error || "AUTH_FAILED",
      }, authResponse.status);
    }

    const userId = authData.user?.id || authData.id;
    if (ipHash && userId) {
      const { error: historyError } = await admin.from("account_ip_history").upsert({
        user_id: userId,
        ip_hash: ipHash,
        last_seen_at: new Date().toISOString(),
      }, { onConflict: "user_id,ip_hash", ignoreDuplicates: false });
      if (historyError) console.error("IP history write failed:", historyError.message);
    }

    return json({
      user: authData.user || authData,
      session: authData.access_token ? {
        access_token: authData.access_token,
        refresh_token: authData.refresh_token,
      } : null,
    });
  } catch (error) {
    console.error("auth-gateway error:", error);
    return json({ error: error instanceof Error ? error.message : "Unexpected server error." }, 500);
  }
});
