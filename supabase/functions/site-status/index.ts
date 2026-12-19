import { isSiteAdmin, readMaintenanceEnabled } from "../_shared/maintenance.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://blazystick.github.io",
  "Vary": "Origin",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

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

  const maintenanceEnabled = await readMaintenanceEnabled(supabaseUrl);
  if (maintenanceEnabled === null) return json({ error: "Service status could not be verified." }, 503);

  let isAdmin = false;
  const authorization = req.headers.get("Authorization") || "";
  if (authorization.startsWith("Bearer ")) {
    try {
      const userResponse = await fetch(supabaseUrl + "/auth/v1/user", {
        headers: { apikey: anonKey, Authorization: authorization },
        signal: AbortSignal.timeout(8000),
      });
      if (userResponse.ok) {
        const user = await userResponse.json();
        if (user?.id) isAdmin = (await isSiteAdmin(supabaseUrl, String(user.id))) === true;
      }
    } catch {
      isAdmin = false;
    }
  }

  return json({ maintenanceEnabled, isAdmin });
});
