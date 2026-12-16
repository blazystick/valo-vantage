import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    const authorization = req.headers.get("Authorization") || "";

    if (!supabaseUrl || !anonKey || !serviceRoleKey || !authorization.startsWith("Bearer ")) {
      return json({ error: "Missing configuration or session." }, 401);
    }

    // Verify the caller's access token independently of the request body.
    const authClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: authData, error: authError } = await authClient.auth.getUser();
    if (authError || !authData.user) return json({ error: "Your session is invalid. Please log in again." }, 401);

    // The service-role client is only used inside this function. It is never returned to the browser.
    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: adminRecord, error: roleError } = await adminClient
      .from("admin_users")
      .select("user_id")
      .eq("user_id", authData.user.id)
      .maybeSingle();

    if (roleError) return json({ error: "Admin authorization could not be checked." }, 500);
    if (!adminRecord) return json({ error: "You do not have permission to use the admin panel." }, 403);

    const body = await req.json().catch(() => ({}));
    const action = String(body.action || "");

    if (action === "list") {
      const page = Math.max(1, Math.min(1000, Number(body.page) || 1));
      const perPage = Math.max(1, Math.min(100, Number(body.perPage) || 50));
      const { data, error } = await adminClient.auth.admin.listUsers({ page, perPage });
      if (error) return json({ error: error.message }, 400);

      const users = data.users || [];
      const ids = users.map((user) => user.id);
      const { data: profiles, error: profileError } = ids.length
        ? await adminClient.from("profiles").select("id, username, created_at").in("id", ids)
        : { data: [], error: null };
      if (profileError) return json({ error: "User profiles could not be loaded." }, 500);

      const { data: adminRows, error: adminsError } = ids.length
        ? await adminClient.from("admin_users").select("user_id").in("user_id", ids)
        : { data: [], error: null };
      if (adminsError) return json({ error: "Admin roles could not be loaded." }, 500);

      const profileMap = new Map((profiles || []).map((profile) => [profile.id, profile]));
      const adminIds = new Set((adminRows || []).map((row) => row.user_id));
      const { data: banLogs, error: banLogsError } = ids.length
        ? await adminClient.from("admin_audit_logs").select("target_user_id, reason, created_at").eq("action", "ban").in("target_user_id", ids).order("created_at", { ascending: false })
        : { data: [], error: null };
      if (banLogsError) return json({ error: "Ban reasons could not be loaded." }, 500);
      const banReasonMap = new Map<string, string>();
      for (const entry of banLogs || []) if (entry.target_user_id && !banReasonMap.has(entry.target_user_id)) banReasonMap.set(entry.target_user_id, entry.reason || "");

      // Only account IDs and keyed hashes are compared; plaintext IP addresses are never exposed.
      const { data: ipRows, error: ipRowsError } = await adminClient
        .from("account_ip_history").select("user_id, ip_hash");
      if (ipRowsError) return json({ error: "Account network history could not be loaded." }, 500);
      const usersByHash = new Map<string, Set<string>>();
      for (const row of ipRows || []) {
        if (!usersByHash.has(row.ip_hash)) usersByHash.set(row.ip_hash, new Set());
        usersByHash.get(row.ip_hash)!.add(row.user_id);
      }
      const multiAccountIds = new Set<string>();
      for (const row of ipRows || []) {
        if ((usersByHash.get(row.ip_hash)?.size || 0) > 1) multiAccountIds.add(row.user_id);
      }
      return json({
        users: users.map((user) => ({
          id: user.id,
          username: profileMap.get(user.id)?.username || user.user_metadata?.username || "Unknown",
          created_at: user.created_at,
          last_sign_in_at: user.last_sign_in_at,
          banned_until: user.banned_until || null,
          ban_reason: banReasonMap.get(user.id) || "",
          is_admin: adminIds.has(user.id),
          is_multi_account: multiAccountIds.has(user.id),
        })),
        page,
        perPage,
        total: data.total ?? null,
      });
    }

    if (action === "analysis-logs") {
      const limit = Math.max(1, Math.min(200, Number(body.limit) || 100));
      const { data: logs, error: logsError } = await adminClient
        .from("analysis_logs")
        .select("id, user_id, file_name, file_size_bytes, video_duration_seconds, status, duration_seconds, error_message, details, created_at")
        .order("created_at", { ascending: false })
        .limit(limit);
      if (logsError) return json({ error: "Analysis logs could not be loaded: " + logsError.message }, 500);
      const ids = [...new Set((logs || []).map((log) => log.user_id))];
      const { data: profiles, error: profileError } = ids.length
        ? await adminClient.from("profiles").select("id, username").in("id", ids)
        : { data: [], error: null };
      if (profileError) return json({ error: "Log usernames could not be loaded." }, 500);
      const names = new Map((profiles || []).map((profile) => [profile.id, profile.username]));
      return json({ logs: (logs || []).map((log) => ({
        ...log,
        username: names.get(log.user_id) || "Unknown",
      })) });
    }

    const targetUserId = String(body.userId || "");
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(targetUserId)) {
      return json({ error: "A valid user ID is required." }, 400);
    }
    if (targetUserId === authData.user.id) {
      return json({ error: "You cannot ban or delete your own admin account here." }, 400);
    }

    const { data: targetAdmin, error: targetRoleError } = await adminClient
      .from("admin_users")
      .select("user_id")
      .eq("user_id", targetUserId)
      .maybeSingle();
    if (targetRoleError) return json({ error: "Target account permissions could not be checked." }, 500);
    if (targetAdmin) return json({ error: "Admin accounts cannot be banned or deleted from this panel." }, 403);

    const reason = String(body.reason || "").trim().slice(0, 500);

    if (action === "ban") {
      const hours = Number(body.durationHours);
      if (!Number.isFinite(hours) || hours < 1 || hours > 876000) {
        return json({ error: "Ban duration must be between 1 hour and 100 years." }, 400);
      }
      const { data: updated, error } = await adminClient.auth.admin.updateUserById(targetUserId, {
        ban_duration: `${Math.floor(hours)}h`,
      });
      if (error) return json({ error: error.message }, 400);

      // Apply IP bans only to addresses that are not recorded for ANY admin account.
      const { data: targetIps, error: targetIpsError } = await adminClient
        .from("account_ip_history").select("ip_hash").eq("user_id", targetUserId);
      if (targetIpsError) return json({ error: "Account was banned, but its IP history could not be loaded: " + targetIpsError.message }, 500);
      const { data: admins, error: adminsError } = await adminClient.from("admin_users").select("user_id");
      if (adminsError) return json({ error: "Account was banned, but admin IP exemptions could not be checked." }, 500);
      const adminIds = (admins || []).map((row) => row.user_id);
      let adminHashes = new Set<string>();
      if (adminIds.length) {
        const { data: rows, error: hashesError } = await adminClient
          .from("account_ip_history").select("ip_hash").in("user_id", adminIds);
        if (hashesError) return json({ error: "Account was banned, but admin IP exemptions could not be checked." }, 500);
        adminHashes = new Set((rows || []).map((row) => row.ip_hash));
      }
      const bannedUntil = updated.user?.banned_until || new Date(Date.now() + Math.floor(hours) * 3600000).toISOString();
      const eligibleIps = [...new Set((targetIps || []).map((row) => row.ip_hash))]
        .filter((hash) => !adminHashes.has(hash));
      if (eligibleIps.length) {
        const { error: ipBanError } = await adminClient.from("ip_bans").upsert(
          eligibleIps.map((ip_hash) => ({
            ip_hash, source_user_id: targetUserId, banned_until: bannedUntil, reason,
          })),
          { onConflict: "ip_hash,source_user_id" },
        );
        if (ipBanError) return json({ error: "Account was banned, but IP bans could not be saved: " + ipBanError.message }, 500);
      }

      // If this account is already banned, update its latest ban record instead of
      // creating a second record. The login screen and admin list both read this row.
      const { data: latestAction, error: latestActionError } = await adminClient
        .from("admin_audit_logs").select("id, action").eq("target_user_id", targetUserId)
        .order("created_at", { ascending: false }).limit(1).maybeSingle();
      if (latestActionError) return json({ error: "Ban was applied, but the previous ban reason could not be checked: " + latestActionError.message }, 500);
      const logPayload = {
        admin_id: authData.user.id,
        target_user_id: targetUserId,
        action: "ban",
        reason,
        details: { duration_hours: Math.floor(hours), banned_until: bannedUntil, ip_bans_created: eligibleIps.length },
      };
      const logResult = latestAction?.action === "ban"
        ? await adminClient.from("admin_audit_logs").update(logPayload).eq("id", latestAction.id)
        : await adminClient.from("admin_audit_logs").insert(logPayload);
      if (logResult.error) return json({ error: "Ban applied, but audit logging failed: " + logResult.error.message }, 500);
      return json({ success: true, banned_until: bannedUntil, ip_bans_created: eligibleIps.length });
    }

    if (action === "unban") {
      const { error } = await adminClient.auth.admin.updateUserById(targetUserId, { ban_duration: "none" });
      if (error) return json({ error: error.message }, 400);

      const { error: ipUnbanError } = await adminClient.from("ip_bans").delete().eq("source_user_id", targetUserId);
      if (ipUnbanError) return json({ error: "Account ban removed, but IP bans could not be removed: " + ipUnbanError.message }, 500);

      const { error: logError } = await adminClient.from("admin_audit_logs").insert({
        admin_id: authData.user.id,
        target_user_id: targetUserId,
        action: "unban",
        reason,
        details: { ip_bans_removed: true },
      });
      if (logError) return json({ error: "Ban removed, but audit logging failed: " + logError.message }, 500);
      return json({ success: true });
    }

    if (action === "delete") {
      if (body.confirm !== true) return json({ error: "Account deletion requires explicit confirmation." }, 400);
      const { error } = await adminClient.auth.admin.deleteUser(targetUserId);
      if (error) return json({ error: error.message }, 400);

      const { error: logError } = await adminClient.from("admin_audit_logs").insert({
        admin_id: authData.user.id,
        target_user_id: targetUserId,
        action: "delete",
        reason,
        details: { deleted: true },
      });
      if (logError) return json({ error: "Account deleted, but audit logging failed: " + logError.message }, 500);
      return json({ success: true });
    }

    return json({ error: "Unknown admin action." }, 400);
  } catch (error) {
    console.error("admin-users error:", error);
    return json({ error: error instanceof Error ? error.message : "Unexpected server error." }, 500);
  }
});
