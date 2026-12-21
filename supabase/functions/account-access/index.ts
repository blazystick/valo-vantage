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
    const client = createClient(url, anon, { global: { headers: { Authorization: authorization } }, auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await client.auth.getUser();
    if (error || !data.user) return json({ error: "Session invalid." }, 401);
    const ban = await readAccountBan(url, data.user.id);
    if (ban.status === "unavailable") return json({ status: "unavailable" }, 503);
    if (ban.status === "banned") return json({ status: "banned", reason: ban.reason, banned_until: ban.bannedUntil }, 403);
    const access = await checkAccountEntitlement(url, data.user.id);
    if (access.status === "unavailable") return json({ status: "unavailable" }, 503);
    if (access.status === "expired" || access.status === "revoked") return json({ status: access.status }, 403);
    return json({ status: access.status });
  } catch {
    return json({ status: "unavailable" }, 503);
  }
});
