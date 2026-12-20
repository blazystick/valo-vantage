import { isSiteAdmin, readAccountBan, readMaintenanceEnabled } from "../_shared/maintenance.ts";

async function hashIp(ip: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ip));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function tokenSubject(token: string): string {
  try {
    const payload = token.split(".")[1];
    if (!payload) return "";
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="));
    const subject = JSON.parse(decoded)?.sub;
    return typeof subject === "string" && /^[0-9a-f-]{36}$/i.test(subject) ? subject : "";
  } catch {
    return "";
  }
}
function requestIp(req: Request): string {
  const chain = req.headers.get("x-forwarded-for")?.split(",").map((part) => part.trim()).filter(Boolean);
  return (chain?.at(-1) || req.headers.get("x-real-ip") || "").trim().toLowerCase();
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://blazystick.github.io",
  "Vary": "Origin",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// Small per-isolate cache reduces repeated status table reads during refresh bursts.
// A maintenance toggle may take up to 5 seconds to reach this isolate.
let maintenanceCache: { value: boolean; expiresAt: number } | null = null;
async function cachedMaintenanceStatus(supabaseUrl: string): Promise<boolean | null> {
  const now = Date.now();
  if (maintenanceCache && maintenanceCache.expiresAt > now) return maintenanceCache.value;
  const value = await readMaintenanceEnabled(supabaseUrl);
  if (value !== null) maintenanceCache = { value, expiresAt: now + 5000 };
  return value;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const origin = req.headers.get("Origin");
  if (origin && origin !== "https://blazystick.github.io") return json({ error: "Origin not allowed." }, 403);
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
  if (!supabaseUrl || !anonKey) return json({ error: "Service status is unavailable." }, 503);

  const maintenanceEnabled = await cachedMaintenanceStatus(supabaseUrl);
  if (maintenanceEnabled === null) return json({ error: "Service status could not be verified." }, 503);

  let isAdmin = false;
  let accountBan: { bannedUntil: string; reason: string } | null = null;
  let ipBan: { bannedUntil: string | null; reason: string } | null = null;
  const authorization = req.headers.get("Authorization") || "";
  if (authorization.startsWith("Bearer ")) {
    let userResponse: Response;
    try {
      userResponse = await fetch(supabaseUrl + "/auth/v1/user", {
        headers: { apikey: anonKey, Authorization: authorization },
        signal: AbortSignal.timeout(8000),
      });
    } catch {
      return json({ error: "Account session could not be verified." }, 503);
    }
    if (!userResponse.ok) {
      const token = authorization.slice(7).trim();
      const subject = tokenSubject(token);
      if (subject) {
        const rejectedTokenBan = await readAccountBan(supabaseUrl, subject);
        if (rejectedTokenBan.status === "banned") {
          accountBan = { bannedUntil: rejectedTokenBan.bannedUntil, reason: rejectedTokenBan.reason };
          return json({ maintenanceEnabled, isAdmin: false, accountBan, ipBan: null });
        }
        if (rejectedTokenBan.status === "unavailable") return json({ code: "ACCOUNT_STATUS_UNAVAILABLE", error: "Account access could not be verified." }, 503);
      }
      return json({ error: "Your session is invalid." }, 401);
    }
    const user = await userResponse.json();
    if (!user?.id) return json({ error: "Account could not be verified." }, 401);

    const banCheck = await readAccountBan(supabaseUrl, String(user.id));
    if (banCheck.status === "unavailable") {
      return json({ code: "ACCOUNT_STATUS_UNAVAILABLE", error: "Account access could not be verified." }, 503);
    }
    if (banCheck.status === "banned") {
      accountBan = { bannedUntil: banCheck.bannedUntil, reason: banCheck.reason };
    }
    const adminStatus = await isSiteAdmin(supabaseUrl, String(user.id));
    if (adminStatus === null) return json({ error: "Account role could not be verified." }, 503);
    isAdmin = adminStatus;
  }

  if (!isAdmin) {
    const ip = requestIp(req);
    const hashSecret = Deno.env.get("IP_HASH_SECRET") || "";
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    if (!hashSecret || !serviceRoleKey) return json({ error: "Network access could not be verified." }, 503);
    if (ip) {
      const ipHash = await hashIp(ip, hashSecret);
      const banResponse = await fetch(
        supabaseUrl + "/rest/v1/ip_bans?select=banned_until,reason&ip_hash=eq." + encodeURIComponent(ipHash) +
          "&or=(banned_until.is.null,banned_until.gt." + encodeURIComponent(new Date().toISOString()) + ")&order=created_at.desc&limit=1",
        { headers: { apikey: serviceRoleKey, Authorization: "Bearer " + serviceRoleKey }, signal: AbortSignal.timeout(8000) },
      );
      if (!banResponse.ok) return json({ error: "Network ban status could not be verified." }, 503);
      const rows = await banResponse.json();
      if (!Array.isArray(rows)) return json({ error: "Network ban status was invalid." }, 503);
      if (rows.length) ipBan = { bannedUntil: rows[0].banned_until || null, reason: String(rows[0].reason || "").slice(0, 500) };
    }
  }

  return json({ maintenanceEnabled, isAdmin, accountBan, ipBan });
});
