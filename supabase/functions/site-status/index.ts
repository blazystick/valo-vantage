import { isSiteAdmin, readAccountBan, readMaintenanceEnabled } from "../_shared/maintenance.ts";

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
    if (!userResponse.ok) return json({ error: "Your session is invalid." }, 401);
    const user = await userResponse.json();
    if (!user?.id) return json({ error: "Account could not be verified." }, 401);

    const banCheck = await readAccountBan(supabaseUrl, String(user.id));
    if (banCheck.status === "unavailable") {
      return json({ code: "ACCOUNT_STATUS_UNAVAILABLE", error: "Account access could not be verified." }, 503);
    }
    if (banCheck.status === "banned") {
      accountBan = { bannedUntil: banCheck.bannedUntil, reason: banCheck.reason };
    }
    isAdmin = (await isSiteAdmin(supabaseUrl, String(user.id))) === true;
  }

  return json({ maintenanceEnabled, isAdmin, accountBan });
});
