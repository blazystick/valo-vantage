import { generateContentWithFreeFallback, detectGeminiQuotaType } from "../_shared/gemini.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://blazystick.github.io",
  "Vary": "Origin",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-vantage-action, x-vantage-upload-url, x-vantage-upload-offset, x-vantage-upload-total, x-vantage-upload-command",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Expose-Headers": "X-Vantage-Upload-Size-Received, X-Vantage-Upload-Status",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

async function removeGeminiFile(name: string, apiKey: string) {
  if (!name) return;
  await fetch("https://generativelanguage.googleapis.com/v1beta/" + name, {
    method: "DELETE",
    headers: { "x-goog-api-key": apiKey },
  }).catch(() => {});
}

async function removeJob(jobId: string, supabaseUrl: string, supabaseKey: string, authorization: string) {
  await fetch(supabaseUrl + "/rest/v1/video_analysis_jobs?id=eq." + encodeURIComponent(jobId), {
    method: "DELETE",
    headers: { apikey: supabaseKey, Authorization: authorization },
  }).catch(() => {});
}

async function removeStorageObject(path: string, supabaseUrl: string, supabaseKey: string, authorization: string) {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  await fetch(supabaseUrl + "/storage/v1/object/vantage-videos/" + encoded, {
    method: "DELETE",
    headers: { apikey: supabaseKey, Authorization: authorization },
  }).catch(() => {});
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const requestOrigin = req.headers.get("Origin");
  if (requestOrigin && requestOrigin !== "https://blazystick.github.io") {
    return new Response("Origin not allowed.", { status: 403 });
  }
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  const authorization = req.headers.get("Authorization") || "";
  const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
  const supabaseKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
  let secretKey = "";
  try {
    const secretKeys = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}");
    secretKey = typeof secretKeys.default === "string" ? secretKeys.default : "";
  } catch {
    console.error("Could not parse Supabase secret keys configuration.");
  }
  const legacyServiceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  const serviceRoleKey = secretKey || legacyServiceRoleKey;
  const geminiApiKey = Deno.env.get("GEMINI_API_KEY") || "";

  try {
    if (!authorization.startsWith("Bearer ")) return json({ error: "Önce hesabına giriş yap." }, 401);
    if (!supabaseUrl || !supabaseKey || !geminiApiKey) return json({ error: "Video analizi yapılandırılmamış." }, 503);

    const userResponse = await fetch(supabaseUrl + "/auth/v1/user", {
      headers: { apikey: supabaseKey, Authorization: authorization },
    });
    if (!userResponse.ok) return json({ error: "Oturumun geçerli değil. Yeniden giriş yap." }, 401);
    const user = await userResponse.json();
    if (!serviceRoleKey) return json({ error: "Video upload security is not configured." }, 503);
    const serviceHeaders: Record<string, string> = {
      apikey: serviceRoleKey,
      ...(!secretKey ? { Authorization: "Bearer " + serviceRoleKey } : {}),
      "Content-Type": "application/json",
    };
    const hashUploadUrl = async (value: string) => {
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
      return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
    };
    const parseUploadUrl = (value: string) => {
      try {
        const parsed = new URL(value);
        return parsed.protocol === "https:" &&
          parsed.hostname === "generativelanguage.googleapis.com" &&
          parsed.pathname === "/upload/v1beta/files" &&
          !!parsed.search && !parsed.username && !parsed.password && !parsed.port && !parsed.hash
          ? parsed.toString() : "";
      } catch { return ""; }
    };
    const loadUploadSession = async (uploadUrl: string) => {
      const urlHash = await hashUploadUrl(uploadUrl);
      const response = await fetch(
        supabaseUrl + "/rest/v1/video_upload_sessions?select=id,user_id,expected_size,uploaded_bytes,status,expires_at&user_id=eq." +
          encodeURIComponent(user.id) + "&upload_url_hash=eq." + urlHash + "&limit=1",
        { headers: serviceHeaders, signal: AbortSignal.timeout(10000) },
      );
      if (!response.ok) throw new Error("Video upload session could not be verified.");
      const rows = await response.json();
      return { urlHash, session: Array.isArray(rows) ? rows[0] || null : null };
    };
    const callUploadRpc = async (name: string, args: Record<string, unknown>) => {
      const response = await fetch(supabaseUrl + "/rest/v1/rpc/" + name, {
        method: "POST",
        headers: serviceHeaders,
        body: JSON.stringify(args),
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) throw new Error("Video upload security check failed.");
      return await response.json();
    };
    if (req.headers.get("X-Vantage-Action") === "upload-chunk") {
      const rawUploadUrl = req.headers.get("X-Vantage-Upload-Url") || "";
      const uploadUrl = parseUploadUrl(rawUploadUrl);
      const offsetText = req.headers.get("X-Vantage-Upload-Offset") || "";
      const totalText = req.headers.get("X-Vantage-Upload-Total") || "";
      const command = req.headers.get("X-Vantage-Upload-Command") || "";
      if (!uploadUrl || uploadUrl !== rawUploadUrl ||
          !/^[0-9]+$/.test(offsetText) || !/^[0-9]+$/.test(totalText) ||
          !["upload", "upload, finalize", "query"].includes(command)) {
        return json({ error: "Gemini aktarım parametreleri geçersiz." }, 400);
      }
      const offset = Number(offsetText);
      const total = Number(totalText);
      if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(total) || total <= 0 || total > 2 * 1024 * 1024 * 1024) {
        return json({ error: "Video aktarım boyutu geçersiz." }, 400);
      }
      const { urlHash, session } = await loadUploadSession(uploadUrl);
      if (!session || session.status !== "uploading" || Date.parse(session.expires_at) <= Date.now()) {
        return json({ error: "Bu yükleme oturumu hesabına ait değil veya süresi dolmuş." }, 403);
      }
      if (Number(session.expected_size) !== total) return json({ error: "Aktarım boyutu oturumla uyuşmuyor." }, 400);

      let chunk: ArrayBuffer | undefined;
      if (command === "query") {
        const upstream = await fetch(uploadUrl, {
          method: "POST",
          headers: { "X-Goog-Upload-Command": "query" },
          signal: AbortSignal.timeout(30000),
        });
        const upstreamText = await upstream.text().catch(() => "");
        const receivedHeader = upstream.headers.get("x-goog-upload-size-received") || "";
        const hasValidReceived = /^[0-9]+$/.test(receivedHeader);
        const received = hasValidReceived ? Number(receivedHeader) : null;
        const upstreamStatus = String(upstream.headers.get("x-goog-upload-status") || "").toLowerCase();
        if (upstream.ok && received !== null && Number.isSafeInteger(received) && received >= 0 && received <= total) {
          await callUploadRpc("sync_video_upload_session", {
            p_user_id: user.id, p_upload_url_hash: urlHash, p_uploaded_bytes: received,
            p_status: upstreamStatus === "final" ? "uploaded" : "uploading",
          });
        }
        const responseHeaders = new Headers({
          ...corsHeaders,
          "Content-Type": upstream.headers.get("content-type") || "application/json",
          "X-Vantage-Upload-Size-Received": received === null ? "" : String(received),
          "X-Vantage-Upload-Status": upstreamStatus,
        });
        return new Response(upstreamText, { status: upstream.status, headers: responseHeaders });
      }

      chunk = await req.arrayBuffer();
      if (!chunk || !chunk.byteLength || chunk.byteLength > 32 * 1024 * 1024 || offset + chunk.byteLength > total) {
        return json({ error: "Video aktarım parçası boş veya sınırları aşıyor." }, 400);
      }
      const claim = await callUploadRpc("claim_video_upload_chunk", {
        p_user_id: user.id, p_upload_url_hash: urlHash, p_offset: offset,
        p_chunk_size: chunk.byteLength, p_total: total,
      });
      if (claim?.status !== "claimed") {
        return json({
          error: claim?.status === "offset_mismatch"
            ? "Gemini aktarım konumu değişti. Önce yükleme konumunu yeniden doğrula."
            : "Bu video parçası bu oturum için kabul edilmedi.",
          uploadedBytes: claim?.uploaded_bytes ?? null,
        }, 409);
      }

      const upstreamHeaders: Record<string, string> = {
        "X-Goog-Upload-Command": command,
        "Content-Type": "application/octet-stream",
        "X-Goog-Upload-Offset": offsetText,
      };
      const upstream = await fetch(uploadUrl, {
        method: "POST", headers: upstreamHeaders, body: chunk,
        signal: AbortSignal.timeout(120000),
      });
      const upstreamText = await upstream.text().catch(() => "");
      const receivedHeader = upstream.headers.get("x-goog-upload-size-received") || "";
      const received = receivedHeader && /^[0-9]+$/.test(receivedHeader)
        ? Number(receivedHeader) : offset + chunk.byteLength;
      const upstreamStatus = String(upstream.headers.get("x-goog-upload-status") || "").toLowerCase();
      if (upstream.ok && Number.isSafeInteger(received) && received >= 0 && received <= total) {
        const finalStatus = command === "upload, finalize" && received === total ? "uploaded" : "uploading";
        await callUploadRpc("sync_video_upload_session", {
          p_user_id: user.id, p_upload_url_hash: urlHash, p_uploaded_bytes: received, p_status: finalStatus,
        });
      } else if ([400, 401, 403, 404, 413, 415, 422].includes(upstream.status)) {
        await fetch(supabaseUrl + "/rest/v1/video_upload_sessions?user_id=eq." +
          encodeURIComponent(user.id) + "&upload_url_hash=eq." + urlHash, {
          method: "PATCH",
          headers: { ...serviceHeaders, Prefer: "return=minimal" },
          body: JSON.stringify({ status: "expired" }),
        });
      }
      const responseHeaders = new Headers({
        ...corsHeaders,
        "Content-Type": upstream.headers.get("content-type") || "application/json",
        "X-Vantage-Upload-Size-Received": String(received),
        "X-Vantage-Upload-Status": upstreamStatus,
      });
      return new Response(upstreamText, { status: upstream.status, headers: responseHeaders });
    }
    const body = await req.json();

    if (body?.action === "analyze-frames") {
      const frames = body?.frames;
      const duration = Number(body?.duration || 0);
      if (!Array.isArray(frames) || frames.length < 2 || frames.length > 48) return json({ error: "Video kareleri eksik veya sınırı aşıyor. Tekrar dene." }, 400);
      for (const frame of frames) {
        const seconds = Number(frame?.seconds);
        const data = String(frame?.data || "");
        if (!Number.isFinite(seconds) || seconds < 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data) || data.length < 100 || data.length > 150000) return json({ error: "Video karelerinden biri geçersiz. Tekrar dene." }, 400);
      }

      const generateWithRetry = async (parts: Array<Record<string, unknown>>, generationConfig: Record<string, unknown>): Promise<Response> => {
        const attempt = await generateContentWithFreeFallback(
          geminiApiKey,
          { contents: [{ role: "user", parts }], generationConfig },
          50000,
          "video-analysis:frames",
        );
        if (!attempt.response) {
          if (attempt.timedOut) throw new DOMException("Gemini request timed out.", "TimeoutError");
          throw new Error(attempt.error || "All free Gemini models were unavailable.");
        }
        return attempt.response;
      };

      const classifyParts: Array<Record<string, unknown>> = [{
        text: "You are a strict VALORANT POV classifier. For every attached screenshot, classify the frame independently. PLAYER_POV means the camera is clearly the recorded player's own first-person view and the player's own HUD/weapon/crosshair is visible. SPECTATOR means observer/free camera, player-follow broadcast camera, multi-player broadcast panels, or a camera clearly following another player. UNKNOWN means the POV cannot be proven from the screenshot. A map view alone is NEVER enough to call PLAYER_POV. When unsure, choose UNKNOWN, not PLAYER_POV. Do not infer the camera from neighboring frames. Also inspect visible HUD only when the frame is PLAYER_POV. Record clearly visible HUD events from this set: ROUND_START, ROUND_END, KILL_FEED, SPIKE_PLANTED, SPIKE_CARRIED, SPIKE_DROPPED, LOW_HEALTH, ABILITY_USE, SCORE_CHANGE. Do not infer an event from a visual change alone; use an empty array when none is clearly visible. Return JSON only in this exact shape: {\"frames\":[{\"timestampSeconds\":1.25,\"classification\":\"PLAYER_POV|SPECTATOR|UNKNOWN\",\"confidence\":\"high|medium|low\",\"evidence\":\"short visible reason\",\"hudEvents\":[\"KILL_FEED\"],\"hudEvidence\":\"brief visible HUD text or detail\"}]}. Include one classification for every supplied timestamp, with no omissions. Reply in " + (body?.language === "en" ? "English" : "Turkish") + "."
      }];
      for (const frame of frames) {
        classifyParts.push({ text: "FRAME TIMESTAMP: " + Number(frame.seconds).toFixed(2) + " seconds" });
        classifyParts.push({ inline_data: { mime_type: "image/jpeg", data: String(frame.data) } });
      }
      let classifyResponse: Response;
      try {
        classifyResponse = await generateWithRetry(classifyParts, { temperature: 0, maxOutputTokens: 2600, responseMimeType: "application/json" });
      } catch (error) {
        if (error instanceof Error && error.name === "TimeoutError") return json({ error: "POV/spectator kare sınıflandırması zaman aşımına uğradı. Tekrar dene." }, 504);
        throw error;
      }
      const classifyResult = await classifyResponse.json().catch(() => ({}));
      if (!classifyResponse.ok) {
        console.error("Gemini POV classification failed:", classifyResponse.status, classifyResult?.error?.message || "");
        if (classifyResponse.status === 429) {
          const quotaType = detectGeminiQuotaType(classifyResult);
          return json({
            code: quotaType === "daily" ? "AI_DAILY_QUOTA_EXCEEDED" : quotaType === "minute" ? "AI_MINUTE_QUOTA_EXCEEDED" : "AI_QUOTA_OR_CAPACITY_EXCEEDED",
            error: quotaType === "daily" ? "VANTAGE'ın ücretsiz günlük AI kotası doldu. Kota yenilendiğinde tekrar dene." : quotaType === "minute" ? "VANTAGE'ın ücretsiz dakikalık AI kotası doldu. Biraz sonra tekrar dene." : "Şu anda kullanılabilir ücretsiz AI kapasitesi kalmadı. Biraz sonra tekrar dene.",
          }, 429);
        }
        return json({ error: "POV kareleri sınıflandırılamadı (HTTP " + classifyResponse.status + "): " + (classifyResult?.error?.message || "") }, 502);
      }
      const classifyText = classifyResult?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
      if (!classifyText) return json({ error: "POV sınıflandırması boş yanıt döndürdü." }, 502);
      let classificationData: any;
      try { classificationData = JSON.parse(classifyText); } catch {
        const cleaned = classifyText.trim();
        try { classificationData = JSON.parse(cleaned); } catch { return json({ error: "POV sınıflandırma sonucu okunamadı." }, 502); }
      }
      const classifications = Array.isArray(classificationData?.frames) ? classificationData.frames : [];
      const findClassification = (seconds: number) => classifications.find((item: any) => Math.abs(Number(item?.timestampSeconds) - seconds) < 0.08);
      const playerFrames = frames.filter(frame => {
        const item = findClassification(Number(frame.seconds));
        return String(item?.classification || "").toUpperCase() === "PLAYER_POV" && ["high", "medium"].includes(String(item?.confidence || "").toLowerCase());
      });
      const spectatorTimes = frames.filter(frame => String(findClassification(Number(frame.seconds))?.classification || "").toUpperCase() === "SPECTATOR").map(frame => Number(frame.seconds));
      const playerTimes = playerFrames.map(frame => Number(frame.seconds));
      if (playerFrames.length < 2) {
        const allSpectator = spectatorTimes.length >= frames.length * 0.7;
        return json({
          status: "complete",
          framesAnalyzed: frames.length,
          framesUsedForGameplay: 0,
          analysis: {
            summary: allSpectator ? "Kayıtta oyuncunun kendi POV görüntüsü yerine spectator/observer görüntüsü tespit edildi." : "Oyuncunun kendi POV görüntüsü yeterli güvenle doğrulanamadı; yanlış konum veya hareket atfetmemek için oyun hatası üretilmedi.",
            spectator: { mode: allSpectator ? "spectator" : "unknown", confidence: "high", evidence: "Her kare ayrı sınıflandırıldı; spectator ve belirsiz kareler oyun analizi dışında bırakıldı." },
            rounds: [],
            mistakes: [],
            limitations: "Spectator veya POV'si belirsiz kareler oyuncunun konumu, nişanı ya da kararları olarak kullanılmadı."
          },
          excludedSpectatorTimestamps: spectatorTimes,
          playerPovTimestamps: playerTimes
        });
      }

      const analysisParts: Array<Record<string, unknown>> = [{
        text: "You are VANTAGE, an expert Valorant gameplay analyst. Every attached frame has already passed a separate POV classifier as PLAYER_POV with high or medium confidence. Analyze ONLY these verified player POV frames. Never infer anything from spectator footage; spectator and unknown frames were removed before this request and must not be reconstructed or guessed. Use only visible evidence. The frames are sparse keyframes sampled across the full recording, prioritizing visual transitions and periodic context. Do not claim to have seen events between frames. Evaluate only clearly visible player decisions, positioning, crosshair placement, aim, peeking, utility, combat timing and awareness. Infer round boundaries only when supported by visible player POV evidence. Return timestamps in seconds from video start and use only supplied frame timestamps for mistakes. If a mistake is not clearly supported, omit it. Return JSON only: {\"summary\":\"brief overall review\",\"spectator\":{\"mode\":\"player\",\"confidence\":\"high\",\"evidence\":\"frames independently classified as player POV\"},\"rounds\":[{\"number\":1,\"startSeconds\":0,\"endSeconds\":90,\"result\":\"won|lost|unknown\",\"summary\":\"brief\"}],\"mistakes\":[{\"title\":\"brief\",\"timestampSeconds\":12.5,\"evidence\":\"what is visibly happening\",\"whyItMatters\":\"impact\",\"correction\":\"actionable fix\",\"confidence\":\"high|medium\"}],\"limitations\":\"uncertainties\"}. Include up to 3 impactful mistakes, ordered by impact. Video duration: " + duration.toFixed(1) + " seconds. Reply in " + (body?.language === "en" ? "English" : "Turkish") + "."
      }];
      for (const frame of playerFrames) {
        const hud = findClassification(Number(frame.seconds));
        analysisParts.push({ text: "VERIFIED PLAYER POV FRAME: " + Number(frame.seconds).toFixed(2) + " seconds. VISUAL_CHANGE_SCORE: " + Number(frame.changeScore || 0).toFixed(4) + ". HUD_EVENT_CANDIDATES: " + JSON.stringify(Array.isArray(hud?.hudEvents) ? hud.hudEvents : []) + ". HUD_EVIDENCE: " + String(hud?.hudEvidence || "none") + ". The visual-change score and HUD candidates are hints; verify against the actual image and do not invent events." });
        analysisParts.push({ inline_data: { mime_type: "image/jpeg", data: String(frame.data) } });
      }
      let analysisResponse: Response;
      try {
        analysisResponse = await generateWithRetry(analysisParts, { temperature: 0.1, maxOutputTokens: 3800, responseMimeType: "application/json" });
      } catch (error) {
        if (error instanceof Error && error.name === "TimeoutError") return json({ error: "Oyun anları analiz edilirken zaman aşımına uğradı. Tekrar dene." }, 504);
        throw error;
      }
      const result = await analysisResponse.json().catch(() => ({}));
      if (!analysisResponse.ok) {
        console.error("Gemini player-POV frame analysis failed:", analysisResponse.status, result?.error?.message || "");
        return json({ error: "Gemini oyuncu POV karelerini analiz edemedi (HTTP " + analysisResponse.status + "): " + (result?.error?.message || "") }, 502);
      }
      const rawText = result?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
      if (!rawText) return json({ error: "Gemini oyuncu POV karelerinden analiz sonucu üretemedi." }, 502);
      let parsed: any;
      try { parsed = JSON.parse(rawText); } catch {
        const cleaned = rawText.trim();
        try { parsed = JSON.parse(cleaned); } catch { return json({ error: "Gemini analiz sonucu okunamadı. Tekrar dene." }, 502); }
      }
      parsed.spectator = parsed.spectator || { mode: "player", confidence: "high", evidence: "Only independently verified player POV frames were analysed." };
      parsed.excludedSpectatorTimestamps = spectatorTimes;
      parsed.playerPovTimestamps = playerTimes;
      parsed.mistakes = Array.isArray(parsed.mistakes) ? parsed.mistakes.filter((item: any) => {
        const sec = Number(item?.timestampSeconds);
        return Number.isFinite(sec) && playerTimes.some((stamp: number) => Math.abs(stamp - sec) <= 1.5);
      }).slice(0, 3) : [];
      return json({ status: "complete", analysis: parsed, framesAnalyzed: frames.length, framesUsedForGameplay: playerFrames.length, excludedSpectatorFrames: spectatorTimes.length });
    }
    if (body?.action === "start") {
      const mimeType = String(body?.mimeType || "");
      const size = Number(body?.size || 0);
      if (!["video/mp4", "video/webm", "video/quicktime"].includes(mimeType)) return json({ error: "MP4, MOV veya WEBM video yüklemelisin." }, 400);
      if (!Number.isSafeInteger(size) || size <= 0 || size > 2 * 1024 * 1024 * 1024) return json({ error: "Video en fazla 2 GB olabilir." }, 400);

      const startResponse = await fetch("https://generativelanguage.googleapis.com/upload/v1beta/files", {
        method: "POST",
        headers: {
          "x-goog-api-key": geminiApiKey,
          "X-Goog-Upload-Protocol": "resumable",
          "X-Goog-Upload-Command": "start",
          "X-Goog-Upload-Header-Content-Length": String(size),
          "X-Goog-Upload-Header-Content-Type": mimeType,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ file: { display_name: "VANTAGE match " + user.id } }),
        signal: AbortSignal.timeout(30000),
      });
      if (!startResponse.ok) {
        const details = await startResponse.text().catch(() => "");
        console.error("Gemini upload session failed:", startResponse.status, details.slice(0, 300));
        return json({ error: "Gemini yükleme oturumu açılamadı." }, 502);
      }
      const rawUploadUrl = startResponse.headers.get("x-goog-upload-url") || "";
      const uploadUrl = parseUploadUrl(rawUploadUrl);
      if (!uploadUrl || uploadUrl !== rawUploadUrl) return json({ error: "Gemini geçerli bir yükleme adresi göndermedi." }, 502);

      const urlHash = await hashUploadUrl(uploadUrl);
      const registrationResponse = await fetch(supabaseUrl + "/rest/v1/rpc/register_video_upload_session", {
        method: "POST",
        headers: serviceHeaders,
        body: JSON.stringify({ p_user_id: user.id, p_upload_url_hash: urlHash, p_expected_size: size }),
        signal: AbortSignal.timeout(10000),
      });
      if (!registrationResponse.ok) {
        console.error("Video upload session registration failed:", registrationResponse.status);
        return json({ error: "Video yükleme güvenlik kaydı oluşturulamadı." }, 503);
      }
      const registration = await registrationResponse.json();
      if (registration?.status !== "registered") {
        const code = registration?.status || "unavailable";
        const message = code === "active" ? "Zaten devam eden bir video yüklemen var."
          : code === "user_minute_limit" ? "Dakikada yalnızca bir video yükleme oturumu başlatabilirsin."
          : code === "site_minute_limit" ? "VANTAGE'ın dakikalık video yükleme kapasitesi dolu."
          : code === "site_daily_limit" ? "VANTAGE'ın günlük video yükleme kapasitesi doldu."
          : "Video yükleme oturumu başlatılamadı.";
        return json({ code: "VIDEO_UPLOAD_" + String(code).toUpperCase(), error: message }, code === "invalid" ? 400 : 429);
      }
      const chunkGranularity = Number(startResponse.headers.get("x-goog-upload-chunk-granularity")) || 8 * 1024 * 1024;
      return json({ uploadUrl, chunkGranularity, status: "ready" });
    }

    if (body?.action === "finish") {
      const fileName = String(body?.fileName || "");
      const fileUri = String(body?.fileUri || "");
      const mimeType = String(body?.mimeType || "");
      const rawUploadUrl = String(body?.uploadUrl || "");
      const uploadUrl = parseUploadUrl(rawUploadUrl);
      if (!uploadUrl || uploadUrl !== rawUploadUrl ||
          !/^files\/[a-z0-9-]{1,80}$/i.test(fileName) ||
          !fileUri.startsWith("https://generativelanguage.googleapis.com/") ||
          !["video/mp4", "video/webm", "video/quicktime"].includes(mimeType)) {
        return json({ error: "Gemini dosya bilgileri geçersiz." }, 400);
      }
      const { urlHash, session } = await loadUploadSession(uploadUrl);
      if (!session || !["uploaded", "completed"].includes(session.status) ||
          Number(session.uploaded_bytes) !== Number(session.expected_size)) {
        return json({ error: "Bu video yüklemesi hesabınla doğrulanamadı veya tamamlanmadı." }, 403);
      }

      const existingJobResponse = await fetch(
        supabaseUrl + "/rest/v1/video_analysis_jobs?select=id&user_id=eq." +
          encodeURIComponent(user.id) + "&gemini_file_name=eq." + encodeURIComponent(fileName) + "&limit=1",
        { headers: serviceHeaders, signal: AbortSignal.timeout(10000) },
      );
      if (!existingJobResponse.ok) return json({ error: "Mevcut video kaydı doğrulanamadı." }, 503);
      const existingJobs = await existingJobResponse.json();
      if (Array.isArray(existingJobs) && existingJobs.length) {
        await fetch(supabaseUrl + "/rest/v1/video_upload_sessions?id=eq." + encodeURIComponent(session.id), {
          method: "PATCH", headers: { ...serviceHeaders, Prefer: "return=minimal" },
          body: JSON.stringify({ status: "completed" }),
        });
        return json({ jobId: existingJobs[0].id, status: "processing" }, 202);
      }

      const verifyResponse = await fetch("https://generativelanguage.googleapis.com/v1beta/" + fileName, {
        headers: { "x-goog-api-key": geminiApiKey },
        signal: AbortSignal.timeout(20000),
      });
      if (!verifyResponse.ok) return json({ error: "Gemini yüklenen videoyu doğrulayamadı." }, 502);
      const file = await verifyResponse.json();
      if (file.uri !== fileUri || file.name !== fileName) return json({ error: "Yüklenen video doğrulanamadı." }, 400);
      const expectedDisplayName = "VANTAGE match " + user.id;
      if (file.displayName !== expectedDisplayName) return json({ error: "Bu Gemini videosu bu hesaba ait değil." }, 403);

      const jobResponse = await fetch(supabaseUrl + "/rest/v1/video_analysis_jobs", {
        method: "POST",
        headers: { ...serviceHeaders, Prefer: "return=representation" },
        body: JSON.stringify({
          user_id: user.id,
          gemini_file_name: file.name,
          gemini_file_uri: file.uri,
          mime_type: file.mimeType || mimeType,
        }),
      });
      if (!jobResponse.ok) {
        const details = await jobResponse.text().catch(() => "");
        console.error("Could not save video analysis job:", jobResponse.status, details.slice(0, 300));
        await removeGeminiFile(file.name, geminiApiKey);
        return json({ error: "Analiz görevi kaydedilemedi." }, 500);
      }
      const rows = await jobResponse.json();
      await fetch(supabaseUrl + "/rest/v1/video_upload_sessions?id=eq." + encodeURIComponent(session.id), {
        method: "PATCH",
        headers: { ...serviceHeaders, Prefer: "return=minimal" },
        body: JSON.stringify({ status: "completed" }),
      });
      return json({ jobId: rows?.[0]?.id, status: "processing" }, 202);
    }

        if (body?.action === "check") {
      const jobId = String(body?.jobId || "");
      if (!/^[0-9a-f-]{36}$/i.test(jobId)) return json({ error: "Analiz numarası geçersiz." }, 400);
      const claimResponse = await fetch(supabaseUrl + "/rest/v1/rpc/claim_video_analysis_job", {
        method: "POST",
        headers: { apikey: supabaseKey, Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify({ p_job_id: jobId }),
        signal: AbortSignal.timeout(10000),
      });
      if (!claimResponse.ok) return json({ error: "Analiz kilidi alınamadı. Veritabanı migration'ını kontrol et." }, 503);
      const claim = await claimResponse.json();
      if (claim?.status === "not_found") return json({ error: "Analiz kaydı bulunamadı. Videoyu yeniden yükle." }, 404);
      if (claim?.status === "unauthorized") return json({ error: "Bu analiz hesabına ait değil." }, 403);
      if (claim?.status === "processing") return json({ status: "processing" });
      if (claim?.status === "completed") return json({ status: "complete", mistakes: claim.result?.mistakes || [] });
      if (claim?.status === "failed") return json({ status: "failed", error: claim.error || "Analiz başarısız oldu." });
      if (claim?.status !== "claimed") return json({ error: "Analiz durumu okunamadı." }, 500);
      const job = claim;

      const fileResponse = await fetch("https://generativelanguage.googleapis.com/v1beta/" + job.gemini_file_name, {
        headers: { "x-goog-api-key": geminiApiKey },
        signal: AbortSignal.timeout(15000),
      });
      if (!fileResponse.ok) {
        await fetch(supabaseUrl + "/rest/v1/rpc/finish_video_analysis_job", {
          method: "POST",
          headers: { apikey: supabaseKey, Authorization: authorization, "Content-Type": "application/json" },
          body: JSON.stringify({ p_job_id: jobId, p_status: "failed", p_error: "Gemini yüklenen videoyu bulamadı." }),
        });
        await removeGeminiFile(job.gemini_file_name, geminiApiKey);
        return json({ status: "failed", error: "Gemini yüklenen videoyu bulamadı. Tekrar yükle." }, 502);
      }
      const file = await fileResponse.json();
      if (file.state === "PROCESSING") {
        await fetch(supabaseUrl + "/rest/v1/rpc/finish_video_analysis_job", {
          method: "POST",
          headers: { apikey: supabaseKey, Authorization: authorization, "Content-Type": "application/json" },
          body: JSON.stringify({ p_job_id: jobId, p_status: "pending" }),
        });
        return json({ status: "processing" });
      }
      if (file.state !== "ACTIVE") {
        await fetch(supabaseUrl + "/rest/v1/rpc/finish_video_analysis_job", {
          method: "POST",
          headers: { apikey: supabaseKey, Authorization: authorization, "Content-Type": "application/json" },
          body: JSON.stringify({ p_job_id: jobId, p_status: "failed", p_error: "Gemini video dosyasını işleyemedi." }),
        });
        await removeGeminiFile(job.gemini_file_name, geminiApiKey);
        return json({ status: "failed", error: "Gemini video dosyasını işleyemedi. MP4 formatında daha kısa bir kayıt dene." }, 502);
      }

      const prompt = `You are a precise Valorant gameplay analyst. Review the attached full match recording and identify the player's three most important observable gameplay mistakes. Focus on decisions, positioning, crosshair placement when clearly visible, timing, utility use, trading, peeking and awareness. Do not criticize teammates. Do not invent events or infer details that are not visible. Return fewer than three if fewer than three clear mistakes are visible. For every mistake return: title (short), seconds (number of seconds from the start of the video), timestamp (MM:SS), explanation (what happened and why it was a mistake), and improvement (what the player should do instead). Use the video timeline, not round time. Return only valid JSON in this exact shape: {"mistakes":[{"title":"...","seconds":0,"timestamp":"00:00","explanation":"...","improvement":"..."}]}. Reply in ${body?.language === "en" ? "English" : "Turkish"}.`;

      let analysisResponse: Response;
      try {
        const attempt = await generateContentWithFreeFallback(
          geminiApiKey,
          {
            contents: [{
              role: "user",
              parts: [
                { file_data: { mime_type: job.mime_type, file_uri: job.gemini_file_uri } },
                { text: prompt },
              ],
            }],
            generationConfig: { temperature: 0.1, maxOutputTokens: 1000, responseMimeType: "application/json" },
          },
          65000,
          "video-analysis:full-video",
        );
        if (!attempt.response) {
          if (attempt.timedOut) throw new DOMException("Gemini analysis timed out.", "TimeoutError");
          throw new Error(attempt.error || "All free Gemini models were unavailable.");
        }
        analysisResponse = attempt.response;
        console.info("[VANTAGE][Gemini] Full video model selected: " + attempt.model);
      } catch (error) {
        if (error instanceof Error && error.name === "TimeoutError") {
          await fetch(supabaseUrl + "/rest/v1/rpc/finish_video_analysis_job", {
            method: "POST",
            headers: { apikey: supabaseKey, Authorization: authorization, "Content-Type": "application/json" },
            body: JSON.stringify({ p_job_id: jobId, p_status: "failed", p_error: "Gemini analizi zaman aşımına uğradı." }),
          });
          return json({ status: "failed", error: "Gemini analizi 65 saniyeyi aştı. Daha kısa bir video ile tekrar dene." }, 504);
        }
        throw error;
      }

      const result = await analysisResponse.json().catch(() => ({}));
      if (!analysisResponse.ok) {
        console.error("Gemini video analysis failed:", analysisResponse.status, result?.error?.status || "unknown", result?.error?.message || "");
        await fetch(supabaseUrl + "/rest/v1/rpc/finish_video_analysis_job", {
          method: "POST",
          headers: { apikey: supabaseKey, Authorization: authorization, "Content-Type": "application/json" },
          body: JSON.stringify({ p_job_id: jobId, p_status: "failed", p_error: "Gemini HTTP " + analysisResponse.status }),
        });
        await removeGeminiFile(job.gemini_file_name, geminiApiKey);
        if (analysisResponse.status === 429) {
          const quotaType = detectGeminiQuotaType(result);
          return json({
            status: "failed",
            code: quotaType === "daily" ? "AI_DAILY_QUOTA_EXCEEDED" : quotaType === "minute" ? "AI_MINUTE_QUOTA_EXCEEDED" : "AI_QUOTA_OR_CAPACITY_EXCEEDED",
            error: quotaType === "daily" ? "VANTAGE'ın ücretsiz günlük AI kotası doldu. Kota yenilendiğinde tekrar dene." : quotaType === "minute" ? "VANTAGE'ın ücretsiz dakikalık AI kotası doldu. Biraz sonra tekrar dene." : "Şu anda kullanılabilir ücretsiz AI kapasitesi kalmadı. Biraz sonra tekrar dene.",
          }, 429);
        }
        return json({ status: "failed", error: "Gemini video analizini reddetti (HTTP " + analysisResponse.status + "). API model ve kullanım sınırlarını kontrol et." }, 502);
      }

      const rawText = result?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
      if (!rawText) {
        await fetch(supabaseUrl + "/rest/v1/rpc/finish_video_analysis_job", {
          method: "POST",
          headers: { apikey: supabaseKey, Authorization: authorization, "Content-Type": "application/json" },
          body: JSON.stringify({ p_job_id: jobId, p_status: "failed", p_error: "Gemini boş analiz sonucu döndürdü." }),
        });
        await removeGeminiFile(job.gemini_file_name, geminiApiKey);
        return json({ status: "failed", error: "Gemini videodan analiz sonucu üretemedi." }, 502);
      }
      let parsed;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        console.error("Gemini returned invalid analysis JSON.");
        await fetch(supabaseUrl + "/rest/v1/rpc/finish_video_analysis_job", {
          method: "POST",
          headers: { apikey: supabaseKey, Authorization: authorization, "Content-Type": "application/json" },
          body: JSON.stringify({ p_job_id: jobId, p_status: "failed", p_error: "Analiz sonucu geçerli JSON değildi." }),
        });
        await removeGeminiFile(job.gemini_file_name, geminiApiKey);
        return json({ status: "failed", error: "Analiz sonucu okunamadı. Tekrar dene." }, 502);
      }

      const mistakes = Array.isArray(parsed?.mistakes) ? parsed.mistakes.slice(0, 3).filter((item: any) =>
        typeof item?.title === "string" && typeof item?.explanation === "string" &&
        Number.isFinite(Number(item?.seconds)) && typeof item?.timestamp === "string"
      ).map((item: any) => ({
        title: item.title.slice(0, 120),
        seconds: Math.max(0, Number(item.seconds)),
        timestamp: item.timestamp.slice(0, 12),
        explanation: (item.explanation + (item.improvement ? " " + item.improvement : "")).slice(0, 900),
      })) : [];

      const finishResponse = await fetch(supabaseUrl + "/rest/v1/rpc/finish_video_analysis_job", {
        method: "POST",
        headers: { apikey: supabaseKey, Authorization: authorization, "Content-Type": "application/json" },
        body: JSON.stringify({ p_job_id: jobId, p_status: "completed", p_result: { mistakes } }),
        signal: AbortSignal.timeout(10000),
      });
      if (!finishResponse.ok || (await finishResponse.json()) !== true) {
        console.error("Could not persist completed video analysis job:", finishResponse.status);
        return json({ error: "Analiz tamamlandı ancak sonucu güvenli şekilde kaydedilemedi. Biraz sonra tekrar dene." }, 503);
      }
      await removeGeminiFile(job.gemini_file_name, geminiApiKey);
      return json({ status: "complete", mistakes });
    }

    return json({ error: "Geçersiz işlem." }, 400);
  } catch (error) {
    console.error("Video analysis function error:", error);
    return json({
      error: error instanceof Error && error.name === "TimeoutError"
        ? "İşlem zaman aşımına uğradı. Daha küçük bir video ile tekrar dene."
        : "Video analizi sırasında sunucu hatası oluştu.",
    }, 500);
  }
});
