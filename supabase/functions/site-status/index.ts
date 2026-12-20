import { isSiteAdmin, readMaintenanceEnabled, readAccountBan } from "../_shared/maintenance.ts";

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
  let accountBan: Awaited<ReturnType<typeof readAccountBan>> = null;
  const authorization = req.headers.get("Authorization") || "";
  if (authorization.startsWith("Bearer ")) {
    try {
      const userResponse = await fetch(supabaseUrl + "/auth/v1/user", {
        headers: { apikey: anonKey, Authorization: authorization },
        signal: AbortSignal.timeout(8000),
      });
      if (userResponse.ok) {
        const user = await userResponse.json();
        if (user?.id) {
          const userId = String(user.id);
          isAdmin = (await isSiteAdmin(supabaseUrl, userId)) === true;
          if (!isAdmin) accountBan = await readAccountBan(supabaseUrl, userId);
        }
      }
    } catch {
      isAdmin = false;
    }
  }

  // A temporary ban-lookup failure must not lock every legitimate visitor out of the site.
  // Protected Edge Functions still perform their own server-side access checks.
  if (accountBan === "unavailable") {
    console.warn("Account ban status could not be checked; keeping site entry available.");
    accountBan = null;
  }
  return json({ maintenanceEnabled, isAdmin, accountBan: accountBan || null });
});
