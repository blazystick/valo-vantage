import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://blazystick.github.io",
  "Vary": "Origin",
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
  const requestOrigin = req.headers.get("Origin");
  if (requestOrigin && requestOrigin !== "https://blazystick.github.io") {
    return new Response("Origin not allowed.", { status: 403 });
  }
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    const authorization = req.headers.get("Authorization") || "";

    if (!supabaseUrl || !anonKey || !serviceRoleKey || !authorization.startsWith("Bearer ")) {
      return json({ error: "Missing configuration or session." }, 401);
    }

    const authClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: authorization } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: authData, error: authError } = await authClient.auth.getUser();
    if (authError || !authData.user) return json({ error: "Your session is invalid. Please log in again." }, 401);

    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const body = await req.json().catch(() => ({}));
    const action = String(body.action || "");
    const { data: adminRecord, error: roleError } = await adminClient
      .from("admin_users")
      .select("user_id, role")
      .eq("user_id", authData.user.id)
      .eq("role", "admin")
      .maybeSingle();

    if (roleError) return json({ error: "Admin authorization could not be checked." }, 500);
    if (action === "check") return json({ isAdmin: Boolean(adminRecord) });
    if (!adminRecord) return json({ error: "You do not have permission to use the admin panel." }, 403);
    if (action === "maintenance-get") {
      const { data, error } = await adminClient
        .from("site_settings")
        .select("maintenance_enabled, updated_at")
        .eq("id", "global")
        .maybeSingle();
      if (error || !data) return json({ error: "Bakım durumu okunamadı." }, 503);
      return json({ maintenanceEnabled: data.maintenance_enabled === true, updatedAt: data.updated_at });
    }

    if (action === "maintenance-set") {
      if (typeof body.enabled !== "boolean") return json({ error: "Bakım durumu geçersiz." }, 400);
      const { data, error } = await adminClient
        .from("site_settings")
        .update({
          maintenance_enabled: body.enabled,
          updated_at: new Date().toISOString(),
          updated_by: authData.user.id,
        })
        .eq("id", "global")
        .select("maintenance_enabled, updated_at")
        .maybeSingle();
      if (error || !data) return json({ error: "Bakım durumu kaydedilemedi." }, 503);
      return json({ success: true, maintenanceEnabled: data.maintenance_enabled === true, updatedAt: data.updated_at });
    }
    const reason = String(body.reason || "").trim().slice(0, 500);

    const announcementModels = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-2.5-flash-lite"];
    async function announcementGemini(prompt: string) {
      const key = Deno.env.get("GEMINI_API_KEY");
      if (!key) throw new Error("GEMINI_API_KEY is not configured.");
      let last = "Translation service unavailable.";
      for (const model of announcementModels) {
        try {
          const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
            method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
            body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }),
            signal: AbortSignal.timeout(20000),
          });
          const data = await response.json().catch(() => ({}));
          if (!response.ok) { last = String(data?.error?.message || "Gemini HTTP " + response.status); if ([400, 401, 403].includes(response.status)) break; continue; }
          const raw = String(data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text || "").join("") || "").replace(/^\s*`{3}(?:json)?/i, "").replace(/`{3}\s*$/, "").trim();
          return JSON.parse(raw);
        } catch (error) { last = error instanceof Error ? error.message : String(error); }
      }
      throw new Error(last);
    }

    if (action === "announcements-detect") {
      const commits = Array.isArray(body.commits) ? body.commits.slice(0, 100).map((c: any) => ({ sha: String(c.sha || "").slice(0, 40), message: String(c.message || "").slice(0, 500) })).filter((c: any) => c.sha && c.message) : [];
      if (!commits.length) return json({ changelog: [] });
      const prompt = "Review every supplied commit and return ALL genuinely important, user-visible updates you can verify from the commit messages. Do not stop after one or two: include every distinct major feature, substantial improvement, and important user-facing fix. Combine related commits into one item, but keep unrelated changes separate. Exclude trivial fixes, tiny CSS adjustments, spelling, translations, dependency bumps, tests, docs, formatting, and internal refactors. Be selective about importance, not about the number of valid results. Write clear, natural Turkish. Titles must tell users exactly what changed and where; never use vague labels such as \"Geliştirilmiş Duyarlı Tasarım\", \"Daha iyi deneyim\", \"Geliştirilmiş performans\", or \"Yeni özellikler\". When supported by the commits, prefer a concrete title like \"Yönetim paneli artık telefon ekranına sığıyor\" over \"Mobil deneyim geliştirildi\". Descriptions must explain what changed, which part of the site is affected, and the practical result. Do not merely rephrase the title or copy commit messages. Never invent details; if a concrete user benefit cannot be established, exclude it. Return JSON only with a top-level changelog array. Each item must contain commit (exact SHA), title_tr, description_tr, and priority set to high. Use only provided SHAs. Return every qualifying major item. Input: " + JSON.stringify(commits);
      try { const result = await announcementGemini(prompt); const valid = Array.isArray(result?.changelog) ? result.changelog.filter((x: any) => x?.priority === "high" && commits.some((c: any) => c.sha === String(x.commit || "")) && String(x.title_tr || "").trim() && String(x.description_tr || "").trim()).slice(0, 100).map((x: any) => ({ ...x, priority: "high" })) : []; return json({ changelog: valid }); }
      catch (error) { return json({ error: "GitHub changes could not be summarized: " + (error instanceof Error ? error.message : String(error)) }, 502); }
    }

    if (action === "announcements-list") {
      const { data, error } = await adminClient.from("site_announcements")
        .select("*").order("updated_at", { ascending: false }).limit(100);
      if (error) return json({ error: "Announcements could not be loaded: " + error.message }, 500);
      return json({ announcements: data || [] });
    }

    if (action === "announcements-save") {
      const item = body.announcement || {};
      const kind = String(item.kind || "");
      if (!["info", "announcement", "release", "warning"].includes(kind)) return json({ error: "Invalid announcement type." }, 400);
      const clean = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);
      const title_tr = clean(item.title_tr, 120);
      const id = clean(item.id, 64);
      const { data: activeAnnouncements, error: activeLookupError } = await adminClient.from("site_announcements").select("id").eq("is_published", true).limit(2);
      if (activeLookupError) return json({ error: "Published announcement status could not be checked: " + activeLookupError.message }, 500);
      const anotherPublished = (activeAnnouncements || []).some((row) => row.id !== id);
      if (anotherPublished) return json({ error: "Zaten yayında bir duyuru var. İkinci duyuruyu yayınlamak için önce mevcut duyuruyu silmelisin." }, 409);
      let body_tr = clean(item.body_tr, kind === "release" ? 20 : 2000);
      if (kind === "release" && !body_tr) {
        const { data: priorReleases } = await adminClient.from("site_announcements").select("body_tr").eq("kind", "release").order("updated_at", { ascending: false }).limit(100);
        const versions = (priorReleases || []).map((row) => String(row.body_tr || "").trim()).filter((value) => /^v\d+\.\d+\.\d+$/.test(value));
        versions.sort((a, b) => { const av = a.slice(1).split(".").map(Number), bv = b.slice(1).split(".").map(Number); for (let i = 0; i < 3; i++) if (av[i] !== bv[i]) return bv[i] - av[i]; return 0; });
        body_tr = versions[0] || "v1.0.0";
      }
      if (!title_tr || !body_tr) return json({ error: kind === "release" ? "Başlık ve sürüm numarası zorunludur." : "Başlık ve mesaj zorunludur." }, 400);
      if (kind === "release" && !/^v\d+\.\d+\.\d+$/.test(body_tr)) return json({ error: "Sürüm numarası v1.2.3 biçiminde olmalı; başında v bulunmalı." }, 400);
      const sourceChanges = Array.isArray(item.changelog) ? item.changelog.slice(0, 100).map((entry: Record<string, unknown>) => ({ id: clean(entry.id, 100), title_tr: clean(entry.title_tr, 160), description_tr: clean(entry.description_tr, 500), commit: clean(entry.commit, 80) })).filter((entry: { title_tr: string; description_tr: string }) => entry.title_tr && entry.description_tr) : [];
      if (kind === "release" && !sourceChanges.length) return json({ error: "Yenilik paylaşmak için en az bir güncelleme maddesi eklemelisin." }, 400);
      const localized = await announcementGemini("Translate this VANTAGE announcement from Turkish to natural English. Preserve meaning, game terminology and concise tone. Translate every changelog title and description. Do not add or remove items. If the body is a semantic version such as v1.0.0, copy it exactly without translation or modification. Return JSON only with title_en, body_en, changelog [{id,title_en,description_en,commit}]. Source: " + JSON.stringify({ title_tr, body_tr, changelog: sourceChanges }));
      const title_en = clean(localized?.title_en, 120), body_en = kind === "release" ? body_tr : clean(localized?.body_en, 2000);
      if (!title_en || !body_en) return json({ error: "İngilizce sürüm otomatik hazırlanamadı. Tekrar dene." }, 502);
      const translatedChanges = Array.isArray(localized?.changelog) ? localized.changelog : [];
      const changelog = sourceChanges.map((entry) => { const translated = translatedChanges.find((x: any) => x.id === entry.id || x.commit === entry.commit) || {}; return { ...entry, title_en: clean(translated.title_en, 160) || entry.title_tr, description_en: clean(translated.description_en, 500) || entry.description_tr }; });
      const is_published = true;
      const payload = {
        kind, title_tr, title_en, body_tr, body_en, changelog, is_published,
        updated_at: new Date().toISOString(),
        ...(is_published ? { published_at: item.published_at || new Date().toISOString() } : { published_at: null }),
      };
      const result = id
        ? await adminClient.from("site_announcements").update(payload).eq("id", id).select("*").single()
        : await adminClient.from("site_announcements").insert({ ...payload, created_by: authData.user.id }).select("*").single();
      if (result.error) return json({ error: "Announcement could not be saved: " + result.error.message }, 500);
      return json({ announcement: result.data });
    }

    if (action === "announcements-delete") {
      const id = String(body.id || "");
      if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: "Invalid announcement ID." }, 400);
      const { error } = await adminClient.from("site_announcements").delete().eq("id", id);
      if (error) return json({ error: "Announcement could not be deleted: " + error.message }, 500);
      return json({ success: true });
    }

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
        ? await adminClient.from("admin_users").select("user_id, role").eq("role", "admin").in("user_id", ids)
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
      const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
      const { data: logs, error: logsError } = await adminClient
        .from("analysis_logs")
        .select("id, user_id, file_name, file_size_bytes, video_duration_seconds, status, duration_seconds, error_message, details, created_at")
        .gte("created_at", sevenDaysAgo)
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

    if (action === "usage-stats") {
      const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      const minuteSince = new Date(Date.now() - 60 * 1000).toISOString();
      const events: Array<{ model: string; usage_type: string; created_at: string }> = [];
      for (let offset = 0; offset < 20000; offset += 1000) {
        const { data: page, error: usageError } = await adminClient
          .from("gemini_usage_events")
          .select("model, usage_type, created_at")
          .gte("created_at", since)
          .order("created_at", { ascending: false })
          .range(offset, offset + 999);
        if (usageError) return json({ error: "Gemini usage statistics could not be loaded: " + usageError.message }, 500);
        events.push(...(page || []));
        if (!page || page.length < 1000) break;
      }

      const knownModels = [
        { model: "gemini-3.5-flash-lite", minuteLimit: 15, dailyLimit: 500 },
        { model: "gemini-3.1-flash-lite", minuteLimit: 15, dailyLimit: 500 },
        { model: "gemini-4-hydrogen", minuteLimit: null, dailyLimit: null },
        { model: "gemini-3.8-flash", minuteLimit: null, dailyLimit: null },
        { model: "gemini-3.6-flash", minuteLimit: null, dailyLimit: null },
        { model: "gemini-2.5-flash-lite", minuteLimit: 10, dailyLimit: 20 },
      ];
      const now = Date.now();
      const stats = knownModels.map((config) => {
        const modelEvents = events.filter((event) => event.model === config.model);
        const minuteEvents = modelEvents.filter((event) => new Date(event.created_at).getTime() >= now - 60000);
        const countTypes = (rows: typeof modelEvents) => ({
          total: rows.length,
          chat: rows.filter((event) => event.usage_type === "chat").length,
          analysis: rows.filter((event) => event.usage_type === "analysis").length,
        });
        const minute = countTypes(minuteEvents);
        const daily = countTypes(modelEvents);
        return {
          model: config.model,
          limits: { minute: config.minuteLimit, daily: config.dailyLimit },
          minute: { ...minute, remaining: config.minuteLimit === null ? null : Math.max(0, config.minuteLimit - minute.total) },
          daily: { ...daily, remaining: config.dailyLimit === null ? null : Math.max(0, config.dailyLimit - daily.total) },
          limitKnown: config.minuteLimit !== null && config.dailyLimit !== null,
        };
      });
      return json({
        models: stats,
        trackedSince: since,
        generatedAt: new Date().toISOString(),
        note: "Counts are successful VANTAGE requests recorded by the server. Daily counts use a rolling 24-hour window; Google AI Studio live quota is not directly queried.",
      });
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
      .select("user_id, role")
      .eq("user_id", targetUserId)
      .eq("role", "admin")
      .maybeSingle();
    if (targetRoleError) return json({ error: "Target account permissions could not be checked." }, 500);
    if (targetAdmin) return json({ error: "Admin accounts cannot be banned or deleted from this panel." }, 403);

    if (action === "ban") {
      const hasDuration = body.durationHours !== undefined && body.durationHours !== null;
      const hasReason = body.reason !== undefined;
      if (!hasDuration && !hasReason) return json({ error: "Choose whether to change the ban duration or reason." }, 400);
      const reason = hasReason ? String(body.reason || "").trim().slice(0, 500) : null;
      let bannedUntil: string | null = null;
      if (hasDuration) {
        const hours = Number(body.durationHours);
        if (!Number.isFinite(hours) || hours < 1 || hours > 876000) {
          return json({ error: "Ban duration must be between 1 hour and 100 years." }, 400);
        }
        const { data: updated, error } = await adminClient.auth.admin.updateUserById(targetUserId, {
          ban_duration: `${Math.floor(hours)}h`,
        });
        if (error) return json({ error: error.message }, 400);
        bannedUntil = updated.user?.banned_until || new Date(Date.now() + Math.floor(hours) * 3600000).toISOString();
      } else {
        const { data: current, error } = await adminClient.auth.admin.getUserById(targetUserId);
        if (error) return json({ error: error.message }, 400);
        bannedUntil = current.user?.banned_until || null;
      }

      const { data: latestAction, error: latestActionError } = await adminClient
        .from("admin_audit_logs").select("id, action, reason, details").eq("target_user_id", targetUserId)
        .order("created_at", { ascending: false }).limit(1).maybeSingle();
      if (latestActionError) return json({ error: "Previous ban details could not be checked: " + latestActionError.message }, 500);
      const finalReason = hasReason ? reason! : (latestAction?.action === "ban" ? (latestAction.reason || "") : "");
      const logPayload = {
        admin_id: authData.user.id,
        target_user_id: targetUserId,
        action: "ban",
        reason: finalReason,
        details: {
          ...(latestAction?.action === "ban" && latestAction.details && typeof latestAction.details === "object" ? latestAction.details : {}),
          ...(hasDuration ? { duration_hours: Math.floor(Number(body.durationHours)) } : {}),
          banned_until: bannedUntil,
        },
      };
      const logResult = latestAction?.action === "ban"
        ? await adminClient.from("admin_audit_logs").update(logPayload).eq("id", latestAction.id)
        : await adminClient.from("admin_audit_logs").insert(logPayload);
      if (logResult.error) return json({ error: "Ban details could not be saved: " + logResult.error.message }, 500);

      const { data: accountIps, error: accountIpsError } = await adminClient
        .from("account_ip_history").select("ip_hash").eq("user_id", targetUserId);
      if (accountIpsError) return json({ error: "Ban updated, but account IP history could not be loaded: " + accountIpsError.message }, 500);
      if (accountIps?.length) {
        const { data: adminAccounts, error: adminAccountsError } = await adminClient.from("admin_users").select("user_id").eq("role", "admin");
        if (adminAccountsError) return json({ error: "Ban updated, but admin network protection could not be checked: " + adminAccountsError.message }, 500);
        const adminIds = (adminAccounts || []).map((row) => row.user_id);
        const ipHashes = [...new Set(accountIps.map((row) => row.ip_hash))];
        const { data: adminIpRows, error: adminIpError } = adminIds.length
          ? await adminClient.from("account_ip_history").select("ip_hash").in("user_id", adminIds).in("ip_hash", ipHashes)
          : { data: [], error: null };
        if (adminIpError) return json({ error: "Ban updated, but admin network protection could not be checked: " + adminIpError.message }, 500);
        const protectedHashes = new Set((adminIpRows || []).map((row) => row.ip_hash));
        const ipBanRows = accountIps.filter((row) => !protectedHashes.has(row.ip_hash)).map((row) => ({
          ip_hash: row.ip_hash,
          source_user_id: targetUserId,
          banned_until: bannedUntil,
          reason: finalReason,
        }));
        if (ipBanRows.length) {
          const { error: ipBanSyncError } = await adminClient.from("ip_bans")
            .upsert(ipBanRows, { onConflict: "ip_hash,source_user_id" });
          if (ipBanSyncError) return json({ error: "Ban updated, but IP bans could not be synced: " + ipBanSyncError.message }, 500);
        }
      }
      return json({ success: true, banned_until: bannedUntil });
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
