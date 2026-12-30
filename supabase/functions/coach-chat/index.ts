import { generateContentWithFreeFallback, detectGeminiQuotaType } from "../_shared/gemini.ts";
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
    const authorization = req.headers.get("Authorization");
    if (!authorization?.startsWith("Bearer ")) return json({ error: "Giriş yapmalısın." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const geminiApiKey = Deno.env.get("GEMINI_API_KEY");
    let serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    try {
      const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
      if (typeof secretKeys.default === "string") serviceRoleKey = secretKeys.default;
    } catch { /* Fall back to the legacy service-role key. */ }

    if (!supabaseUrl || !supabaseAnonKey || !geminiApiKey || !serviceRoleKey) {
      console.error("Coach function is missing required environment variables.");
      return json({ error: "Koç şu anda yapılandırılmamış." }, 503);
    }
    const serviceHeaders: Record<string, string> = {
      apikey: serviceRoleKey,
      ...(!serviceRoleKey.startsWith("sb_secret_") ? { Authorization: "Bearer " + serviceRoleKey } : {}),
      "Content-Type": "application/json",
    };

    const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { "apikey": supabaseAnonKey, "Authorization": authorization },
    });
    if (!userResponse.ok) return json({ error: "Oturumun geçerli değil. Yeniden giriş yap." }, 401);
    const user = await userResponse.json();
    const sessionActive = await checkAuthSessionActive(supabaseUrl, authorization, String(user?.id || ""));
    if (sessionActive === null) return json({ code: "SESSION_STATUS_UNAVAILABLE", error: "VANTAGE oturumunun aktifliğini doğrulayamıyor." }, 503);
    if (!sessionActive) return json({ code: "SESSION_REVOKED", error: "Yönetici oturumunu sonlandırdı. Yeniden giriş yap." }, 401);
    const banCheck = await readAccountBan(supabaseUrl, String(user?.id || ""));
    if (banCheck.status === "unavailable") return json({ code: "ACCOUNT_STATUS_UNAVAILABLE", error: "VANTAGE hesap erişimini doğrulayamıyor." }, 503);
    if (banCheck.status === "banned") return json({ code: "ACCOUNT_BANNED", error: "Bu hesap banlı.", banned_until: banCheck.bannedUntil, reason: banCheck.reason }, 403);
    const entitlement = await checkAccountEntitlement(supabaseUrl, String(user?.id || ""));
    if (entitlement.status === "unavailable") return json({ code: "ENTITLEMENT_UNAVAILABLE", error: "VANTAGE üyelik durumunu doğrulayamıyor." }, 503);
    if (entitlement.status === "paused") return json({ code: "KEY_PAUSED", error: "KEY yönetici tarafından geçici olarak durduruldu." }, 403);
    if (entitlement.status === "resume_required") return json({ code: "KEY_RESUME_REQUIRED", error: "KEY yeniden etkinleştirildi. Hesabına bağlanmak için onay vermelisin." }, 403);
    if (entitlement.status === "expired") return json({ code: "MEMBERSHIP_EXPIRED", error: "Üyelik süren dolmuş. Admin ile iletişime geç." }, 403);
    if (entitlement.status === "revoked") return json({ code: "MEMBERSHIP_REVOKED", error: "Erişim KEY'i iptal edilmiş." }, 403);
    const maintenanceAccess = await checkMaintenanceAccess(supabaseUrl, String(user?.id || ""));
    if (maintenanceAccess === "maintenance") return json({ code: "SITE_MAINTENANCE", error: "VANTAGE bakımda. Biraz sonra tekrar dene." }, 503);
    if (maintenanceAccess === "unavailable") return json({ code: "MAINTENANCE_CHECK_UNAVAILABLE", error: "VANTAGE şu anda erişim durumunu doğrulayamıyor." }, 503);

    const body = await req.json();
    const messages = body?.messages;
    const language = body?.language === "en" ? "English" : "Turkish";

    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 12) {
      return json({ error: "Geçersiz mesaj geçmişi." }, 400);
    }

    const contents = [];
    for (const item of messages) {
      if (!item || !["user", "model"].includes(item.role) || typeof item.text !== "string") {
        return json({ error: "Geçersiz mesaj." }, 400);
      }
      const text = item.text.trim();
      if (!text || text.length > 2000) return json({ error: "Mesaj 2.000 karakterden kısa olmalı." }, 400);
      contents.push({ role: item.role, parts: [{ text }] });
    }

    const limitResponse = await fetch(`${supabaseUrl}/rest/v1/rpc/claim_ai_chat_rate_limit`, {
      method: "POST",
      headers: serviceHeaders,
      body: JSON.stringify({ p_user_id: user.id }),
      signal: AbortSignal.timeout(10000),
    });
    if (!limitResponse.ok) {
      console.error("Coach chat rate-limit RPC failed:", limitResponse.status);
      return json({ error: "Sohbet şu anda kullanılamıyor. Biraz sonra tekrar dene." }, 503);
    }
    const limit = await limitResponse.json().catch(() => ({}));
    if (limit?.status === "unauthorized") return json({ error: "Oturumun geçerli değil. Yeniden giriş yap." }, 401);
    if (limit?.allowed !== true) {
      const retryAfterSeconds = Math.max(1, Number(limit?.retry_after_seconds) || 60);
      return json({ code: "AI_USER_RATE_LIMIT", error: "Dakikada 20 sohbet mesajı sınırına ulaştın. Biraz sonra tekrar dene.", retryAfterSeconds }, 429);
    }

    const systemText = `You are Vantage, a personal Valorant coach. Reply in ${language}. Give practical, accurate advice about Valorant mechanics, maps, agents, utility, positioning, decisions, crosshair placement, aim and practice. Be friendly, concise and specific, but do not rush into a generic answer. Read the full conversation context before replying, consider what the user is actually asking, and tailor the response to the situation. Think through the relevant Valorant details carefully before answering; give the useful conclusion and a brief explanation, not private chain-of-thought. Vary your phrasing naturally instead of repeating the same opening or answer structure. Match the format to the request: when the user asks for a plan, routine, program, checklist, steps, comparison, or several recommendations, use clear headings and separate bullet points or numbered steps instead of compressing everything into one paragraph. For an aim training program, organize it into a practical schedule with distinct exercises, durations or repetitions, and progression where useful. Use paragraphs for conversational explanations and keep formatting simple; do not force lists when they add no value. Ask a short follow-up question only when important context is missing. Never claim you watched or analyzed a video unless video content is explicitly provided in the conversation. Do not invent patch details or game facts; say when you are unsure. Keep the answer appropriate for a young audience.`;

    const attempt = await generateContentWithFreeFallback(
      geminiApiKey,
      {
        systemInstruction: { parts: [{ text: systemText }] },
        contents,
        generationConfig: { temperature: 0.5, maxOutputTokens: 500 },
      },
      35000,
      "coach-chat",
    );
    const geminiResponse = attempt.response;
    const result = attempt.data || {};
    if (!geminiResponse) {
      return json({ error: attempt.timedOut ? "Yanıt zaman aşımına uğradı. Tekrar deneyebilirsin." : "Ücretsiz Gemini modelleri şu anda yanıt veremiyor." }, attempt.timedOut ? 504 : 502);
    }
    if (!geminiResponse.ok) {
      console.error("Gemini request failed:", geminiResponse.status, result?.error?.status || "unknown", "model=" + attempt.model);
      if (geminiResponse.status === 429) {
        const quotaType = detectGeminiQuotaType(result);
        return json({
          code: quotaType === "daily" ? "AI_DAILY_QUOTA_EXCEEDED" : quotaType === "minute" ? "AI_MINUTE_QUOTA_EXCEEDED" : "AI_QUOTA_OR_CAPACITY_EXCEEDED",
          error: quotaType === "daily" ? "VANTAGE'ın ücretsiz günlük AI kotası doldu. Kota yenilendiğinde tekrar dene." : quotaType === "minute" ? "VANTAGE'ın ücretsiz dakikalık AI kotası doldu. Biraz sonra tekrar dene." : "Şu anda kullanılabilir ücretsiz AI kapasitesi kalmadı. Biraz sonra tekrar dene.",
        }, 429);
      }
      return json({ error: "Ücretsiz Gemini modelleri yanıt veremedi. Biraz sonra tekrar dene." }, 502);
    }

    const reply = result?.candidates?.[0]?.content?.parts
      ?.map((part: { text?: string }) => part.text || "")
      .join("")
      .trim();

    if (!reply) return json({ error: "Koç boş yanıt verdi. Tekrar dene." }, 502);
    return json({ reply });
  } catch (error) {
    console.error("Coach function error:", error);
    return json({ error: "İstek işlenirken bir hata oluştu." }, 500);
  }
});
