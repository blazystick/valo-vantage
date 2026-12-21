import { checkMaintenanceAccess, readAccountBan, checkAccountEntitlement, checkAuthSessionActive } from "../_shared/maintenance.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://blazystick.github.io",
  "Vary": "Origin",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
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
    const authorization = req.headers.get("Authorization") || "";
    if (!authorization.startsWith("Bearer ")) return json({ error: "Giriş yapmalısın." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    let secretKey = "";
    try {
      const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
      secretKey = typeof secretKeys.default === "string" ? secretKeys.default : "";
    } catch {
      console.error("Could not parse Supabase secret keys configuration.");
    }
    const serviceRoleKey = secretKey || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    if (!supabaseUrl || !anonKey || !serviceRoleKey) {
      console.error("Analysis log function is missing Supabase configuration.");
      return json({ error: "Analiz kayıt sistemi şu anda yapılandırılmamış." }, 503);
    }

    const userResponse = await fetch(supabaseUrl + "/auth/v1/user", {
      headers: { apikey: anonKey, Authorization: authorization },
    });
    if (!userResponse.ok) return json({ error: "Oturumun geçerli değil. Yeniden giriş yap." }, 401);
    const user = await userResponse.json();
    if (!user?.id) return json({ error: "Kullanıcı doğrulanamadı." }, 401);
    const sessionActive = await checkAuthSessionActive(supabaseUrl, authorization, String(user.id));
    if (sessionActive === null) return json({ code: "SESSION_STATUS_UNAVAILABLE", error: "VANTAGE oturumunun aktifliğini doğrulayamıyor." }, 503);
    if (!sessionActive) return json({ code: "SESSION_REVOKED", error: "Yönetici oturumunu sonlandırdı." }, 401);
    const banCheck = await readAccountBan(supabaseUrl, String(user.id));
    if (banCheck.status === "unavailable") return json({ code: "ACCOUNT_STATUS_UNAVAILABLE", error: "VANTAGE hesap erişimini doğrulayamıyor." }, 503);
    if (banCheck.status === "banned") return json({ code: "ACCOUNT_BANNED", error: "Bu hesap banlı.", banned_until: banCheck.bannedUntil, reason: banCheck.reason }, 403);

    const entitlement = await checkAccountEntitlement(supabaseUrl, String(user.id || ""));
    if (entitlement.status === "unavailable") return json({ code: "ENTITLEMENT_UNAVAILABLE", error: "VANTAGE üyelik durumunu doğrulayamıyor." }, 503);
    if (entitlement.status === "paused") return json({ code: "KEY_PAUSED", error: "KEY yönetici tarafından geçici olarak durduruldu." }, 403);
    if (entitlement.status === "resume_required") return json({ code: "KEY_RESUME_REQUIRED", error: "KEY yeniden etkinleştirildi. Hesabına bağlanmak için onay vermelisin." }, 403);
    if (entitlement.status === "expired") return json({ code: "MEMBERSHIP_EXPIRED", error: "Üyelik süren dolmuş. Admin ile iletişime geç." }, 403);
    if (entitlement.status === "revoked") return json({ code: "MEMBERSHIP_REVOKED", error: "Erişim KEY'i iptal edilmiş." }, 403);
    const body = await req.json();
    if (body?.status === "processing") {
      const maintenanceAccess = await checkMaintenanceAccess(supabaseUrl, String(user.id));
      if (maintenanceAccess === "maintenance") return json({ code: "SITE_MAINTENANCE", error: "VANTAGE bakımda." }, 503);
      if (maintenanceAccess === "unavailable") return json({ code: "MAINTENANCE_CHECK_UNAVAILABLE", error: "VANTAGE erişim durumunu doğrulayamıyor." }, 503);
    }
    const allowedStatuses = ["processing", "success", "failed", "declined"];
    if (!allowedStatuses.includes(body?.status)) return json({ error: "Geçersiz analiz durumu." }, 400);

    const duration = Number(body?.duration_seconds);
    const errorMessage = typeof body?.error_message === "string" ? body.error_message.trim().slice(0, 1000) : "";
    const payload: Record<string, unknown> = {
      status: body.status,
      duration_seconds: Number.isFinite(duration) ? Math.max(0, Math.min(86400, Math.round(duration))) : 0,
      error_message: ["failed", "declined"].includes(body.status) && errorMessage ? errorMessage : null,
    };

    const headers = {
      apikey: serviceRoleKey,
      ...(!secretKey ? { Authorization: "Bearer " + serviceRoleKey } : {}),
      "Content-Type": "application/json",
      Prefer: "return=representation",
    };

    const logId = body?.log_id;
    let response: Response;
    if (logId !== null && logId !== undefined && String(logId) !== "") {
      if (!/^\d+$/.test(String(logId))) return json({ error: "Geçersiz kayıt kimliği." }, 400);
      response = await fetch(
        supabaseUrl + "/rest/v1/analysis_logs?id=eq." + encodeURIComponent(String(logId)) +
          "&user_id=eq." + encodeURIComponent(user.id) + "&status=eq.processing",
        { method: "PATCH", headers, body: JSON.stringify(payload) },
      );
    } else {
      const fileName = typeof body?.file_name === "string" ? body.file_name.trim().slice(0, 255) : "";
      const fileSize = Number(body?.file_size_bytes);
      const videoDuration = Number(body?.video_duration_seconds);
      if (body.status !== "processing") return json({ error: "Yeni analiz kaydı processing durumuyla başlamalı." }, 400);
      if (!fileName || !Number.isFinite(fileSize) || fileSize <= 0 || fileSize > 2 * 1024 * 1024 * 1024) {
        return json({ error: "Video kayıt bilgileri geçersiz." }, 400);
      }
      payload.user_id = user.id;
      payload.file_name = fileName;
      payload.file_size_bytes = Math.round(fileSize);
      payload.video_duration_seconds = Number.isFinite(videoDuration) && videoDuration > 0 && videoDuration <= 3600 ? videoDuration : null;
      const mimeType = String(body?.details?.mime_type || "");
      payload.details = { mime_type: ["video/mp4", "video/webm", "video/quicktime"].includes(mimeType) ? mimeType : null };
      response = await fetch(supabaseUrl + "/rest/v1/analysis_logs?select=id", {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });
    }

    if (!response.ok) {
      const detail = await response.text();
      console.error("analysis_logs write failed:", response.status, detail);
      return json({ error: "Analiz kaydı veritabanına yazılamadı." }, 500);
    }
    const rows = await response.json().catch(() => []);
    if (logId !== null && logId !== undefined && String(logId) !== "" && (!Array.isArray(rows) || rows.length === 0)) {
      if (body.status === "declined") {
        return json({ success: true, id: null, ignored: true });
      }
      return json({ error: "Güncellenecek analiz kaydı bulunamadı." }, 404);
    }
    const savedId = Array.isArray(rows) && rows.length ? rows[0]?.id : logId || null;
    return json({ success: true, id: savedId });
  } catch (error) {
    console.error("analysis-log error:", error);
    return json({ error: "Analiz kaydı sırasında beklenmeyen bir hata oluştu." }, 500);
  }
});
