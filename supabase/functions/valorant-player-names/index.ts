import { checkAccountEntitlement, readAccountBan, checkAuthSessionActive } from "./_shared/maintenance.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://blazystick.github.io",
  "Vary": "Origin",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});
const isUuid = (value: unknown): value is string =>
  typeof value === "string" &&
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const origin = req.headers.get("Origin");
  if (origin && origin !== "https://blazystick.github.io") return json({ error: "Origin not allowed." }, 403);
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);
  try {
    const authorization = req.headers.get("Authorization") || "";
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const henrikKey = Deno.env.get("HENRIKDEV_API_KEY") || "";
    if (!authorization.startsWith("Bearer ") || !supabaseUrl || !anonKey) return json({ error: "Login required." }, 401);
    if (!henrikKey) return json({ error: "Player name lookup is not configured." }, 503);

    const userResponse = await fetch(supabaseUrl + "/auth/v1/user", {
      headers: { apikey: anonKey, Authorization: authorization }, signal: AbortSignal.timeout(10000),
    });
    if (!userResponse.ok) return json({ error: "Session invalid." }, 401);
    const user = await userResponse.json();
    if (!user?.id) return json({ error: "Session invalid." }, 401);
    const sessionActive = await checkAuthSessionActive(supabaseUrl, authorization, String(user.id));
    if (sessionActive === null) return json({ error: "Session status unavailable." }, 503);
    if (!sessionActive) return json({ error: "Session revoked." }, 401);
    const ban = await readAccountBan(supabaseUrl, String(user.id));
    if (ban.status === "unavailable") return json({ error: "Account status unavailable." }, 503);
    if (ban.status === "banned") return json({ error: "Account access denied." }, 403);
    const entitlement = await checkAccountEntitlement(supabaseUrl, String(user.id));
    if (entitlement.status === "unavailable") return json({ error: "Account entitlement unavailable." }, 503);
    if (["paused", "resume_required", "expired", "revoked"].includes(entitlement.status)) return json({ error: "Account access is not active." }, 403);

    const body = await req.json().catch(() => null);
    if (!body || !Array.isArray(body.players) || body.players.length > 20) return json({ error: "Invalid player list." }, 400);
    const players = body.players.filter((player: unknown) =>
      !!player && typeof player === "object" &&
      Number.isInteger((player as Record<string, unknown>).id) &&
      Number((player as Record<string, unknown>).id) >= 1 &&
      Number((player as Record<string, unknown>).id) <= 20 &&
      isUuid((player as Record<string, unknown>).puuid)
    ) as Array<{ id: number; puuid: string }>;
    const unique = [...new Map(players.map(player => [player.id, player])).values()];
    const names: Record<string, string> = {};
    const lookup: Record<string, string> = {};
    let providerError: string | null = null;
    let checked = 0;

    for (const player of unique) {
      checked++;
      let found = false;
      let lastStatus = 0;
      for (const version of ["v1", "v2"]) {
        try {
          const response = await fetch("https://api.henrikdev.xyz/valorant/" + version + "/by-puuid/account/" + encodeURIComponent(player.puuid), {
            headers: { Authorization: henrikKey, "User-Agent": "VANTAGE-AI-Coach/1.0" },
            signal: AbortSignal.timeout(12000),
          });
          lastStatus = response.status;
          if (response.status === 429) {
            lookup[String(player.id)] = "rate_limited";
            providerError = "rate_limited";
            break;
          }
          if (response.status === 401 || response.status === 403) {
            lookup[String(player.id)] = "provider_auth_error";
            providerError = "provider_auth_error";
            break;
          }
          if (!response.ok) {
            if (response.status === 404 && version === "v1") continue;
            lookup[String(player.id)] = response.status === 404 ? "not_found" : "provider_error";
            if (response.status >= 500) providerError = "provider_unavailable";
            break;
          }
          const result = await response.json();
          const account = result?.data;
          const name = typeof account?.name === "string" ? account.name : typeof account?.gameName === "string" ? account.gameName : "";
          const tag = typeof account?.tag === "string" ? account.tag : typeof account?.tagLine === "string" ? account.tagLine : "";
          if (name && tag && name.length <= 64 && tag.length <= 16) {
            names[String(player.id)] = name + "#" + tag;
            lookup[String(player.id)] = "found";
            found = true;
            break;
          }
          if (version === "v1") continue;
          lookup[String(player.id)] = "empty_response";
        } catch {
          lookup[String(player.id)] = "request_failed";
          providerError = "request_failed";
          break;
        }
      }
      if (providerError === "rate_limited" || providerError === "provider_auth_error") break;
      if (!found && !lookup[String(player.id)]) lookup[String(player.id)] = lastStatus === 404 ? "not_found" : "unresolved";
    }

    console.info("valorant-player-names lookup:", JSON.stringify({
      requested: unique.length,
      checked,
      resolved: Object.keys(names).length,
      lookup,
      providerError,
    }));
    return json({ names, lookup, checked, providerError });
  } catch (error) {
    console.error("valorant-player-names failed:", error);
    return json({ error: "Player name lookup failed." }, 500);
  }
});
