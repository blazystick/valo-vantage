const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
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
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  const authorization = req.headers.get("Authorization") || "";
  const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
  const supabaseKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
  const geminiApiKey = Deno.env.get("GEMINI_API_KEY") || "";
  const model = Deno.env.get("GEMINI_MODEL") || "gemini-3.5-flash";

  try {
    if (!authorization.startsWith("Bearer ")) return json({ error: "Önce hesabına giriş yap." }, 401);
    if (!supabaseUrl || !supabaseKey || !geminiApiKey) return json({ error: "Video analizi yapılandırılmamış." }, 503);

    const userResponse = await fetch(supabaseUrl + "/auth/v1/user", {
      headers: { apikey: supabaseKey, Authorization: authorization },
    });
    if (!userResponse.ok) return json({ error: "Oturumun geçerli değil. Yeniden giriş yap." }, 401);
    const user = await userResponse.json();
    const body = await req.json();

    if (body?.action === "upload") {
      const storagePath = String(body?.storagePath || "");
      const mimeType = String(body?.mimeType || "");
      const size = Number(body?.size || 0);
      if (!storagePath.startsWith(user.id + "/") || storagePath.includes("..")) return json({ error: "Video yolu geçersiz." }, 400);
      if (!["video/mp4", "video/webm", "video/quicktime"].includes(mimeType)) return json({ error: "MP4, MOV veya WEBM video yüklemelisin." }, 400);
      if (!Number.isFinite(size) || size <= 0 || size > 500 * 1024 * 1024) return json({ error: "Video en fazla 500 MB olabilir." }, 400);

      const encodedPath = storagePath.split("/").map(encodeURIComponent).join("/");
      const videoResponse = await fetch(supabaseUrl + "/storage/v1/object/vantage-videos/" + encodedPath, {
        headers: { apikey: supabaseKey, Authorization: authorization },
      });
      if (!videoResponse.ok || !videoResponse.body) {
        await removeStorageObject(storagePath, supabaseUrl, supabaseKey, authorization);
        return json({ error: "Video depolama alanından okunamadı. Tekrar yükle." }, 400);
      }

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
        body: JSON.stringify({ file: { display_name: "VANTAGE match " + user.id.slice(0, 8) } }),
        signal: AbortSignal.timeout(30000),
      });
      if (!startResponse.ok) {
        const details = await startResponse.text().catch(() => "");
        console.error("Gemini upload start failed:", startResponse.status, details.slice(0, 400));
        await removeStorageObject(storagePath, supabaseUrl, supabaseKey, authorization);
        return json({ error: "Gemini yükleme oturumu açamadı (HTTP " + startResponse.status + ")." }, 502);
      }
      const uploadUrl = startResponse.headers.get("x-goog-upload-url");
      if (!uploadUrl) {
        await removeStorageObject(storagePath, supabaseUrl, supabaseKey, authorization);
        return json({ error: "Gemini yükleme adresi göndermedi." }, 502);
      }

      const uploadResponse = await fetch(uploadUrl, {
        method: "POST",
        headers: {
          "x-goog-api-key": geminiApiKey,
          "Content-Length": String(size),
          "X-Goog-Upload-Offset": "0",
          "X-Goog-Upload-Command": "upload, finalize",
          "Content-Type": mimeType,
        },
        body: videoResponse.body,
        signal: AbortSignal.timeout(120000),
      });
      if (!uploadResponse.ok) {
        const details = await uploadResponse.text().catch(() => "");
        console.error("Gemini video upload failed:", uploadResponse.status, details.slice(0, 400));
        await removeStorageObject(storagePath, supabaseUrl, supabaseKey, authorization);
        return json({ error: "Video Gemini'ye yüklenemedi (HTTP " + uploadResponse.status + ")." }, 502);
      }

      const uploadResult = await uploadResponse.json().catch(() => ({}));
      const file = uploadResult?.file;
      if (!file?.name || !file?.uri) {
        console.error("Gemini upload returned an invalid file response.");
        await removeStorageObject(storagePath, supabaseUrl, supabaseKey, authorization);
        return json({ error: "Gemini yükleme yanıtı geçersiz." }, 502);
      }

      const jobResponse = await fetch(supabaseUrl + "/rest/v1/video_analysis_jobs", {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: authorization,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          user_id: user.id,
          gemini_file_name: file.name,
          gemini_file_uri: file.uri,
          mime_type: file.mimeType || mimeType,
        }),
      });
      await removeStorageObject(storagePath, supabaseUrl, supabaseKey, authorization);
      if (!jobResponse.ok) {
        const details = await jobResponse.text().catch(() => "");
        console.error("Could not save video analysis job:", jobResponse.status, details.slice(0, 300));
        await removeGeminiFile(file.name, geminiApiKey);
        return json({ error: "Analiz görevi kaydedilemedi. SQL dosyasındaki yeni tabloyu çalıştır." }, 500);
      }
      const rows = await jobResponse.json();
      return json({ jobId: rows?.[0]?.id, status: "processing" }, 202);
    }

    if (body?.action === "check") {
      const jobId = String(body?.jobId || "");
      if (!/^[0-9a-f-]{36}$/i.test(jobId)) return json({ error: "Analiz numarası geçersiz." }, 400);
      const jobResponse = await fetch(
        supabaseUrl + "/rest/v1/video_analysis_jobs?id=eq." + encodeURIComponent(jobId) + "&select=id,gemini_file_name,gemini_file_uri,mime_type",
        { headers: { apikey: supabaseKey, Authorization: authorization } },
      );
      if (!jobResponse.ok) return json({ error: "Analiz kaydı okunamadı." }, 500);
      const jobs = await jobResponse.json();
      const job = jobs?.[0];
      if (!job) return json({ error: "Analiz kaydı bulunamadı. Videoyu yeniden yükle." }, 404);

      const fileResponse = await fetch("https://generativelanguage.googleapis.com/v1beta/" + job.gemini_file_name, {
        headers: { "x-goog-api-key": geminiApiKey },
        signal: AbortSignal.timeout(15000),
      });
      if (!fileResponse.ok) {
        await removeGeminiFile(job.gemini_file_name, geminiApiKey);
        await removeJob(jobId, supabaseUrl, supabaseKey, authorization);
        return json({ status: "failed", error: "Gemini yüklenen videoyu bulamadı. Tekrar yükle." }, 502);
      }
      const file = await fileResponse.json();
      if (file.state === "PROCESSING") return json({ status: "processing" });
      if (file.state !== "ACTIVE") {
        await removeGeminiFile(job.gemini_file_name, geminiApiKey);
        await removeJob(jobId, supabaseUrl, supabaseKey, authorization);
        return json({ status: "failed", error: "Gemini video dosyasını işleyemedi. MP4 formatında daha kısa bir kayıt dene." }, 502);
      }

      const prompt = `You are a precise Valorant gameplay analyst. Review the attached full match recording and identify the player's three most important observable gameplay mistakes. Focus on decisions, positioning, crosshair placement when clearly visible, timing, utility use, trading, peeking and awareness. Do not criticize teammates. Do not invent events or infer details that are not visible. Return fewer than three if fewer than three clear mistakes are visible. For every mistake return: title (short), seconds (number of seconds from the start of the video), timestamp (MM:SS), explanation (what happened and why it was a mistake), and improvement (what the player should do instead). Use the video timeline, not round time. Return only valid JSON in this exact shape: {"mistakes":[{"title":"...","seconds":0,"timestamp":"00:00","explanation":"...","improvement":"..."}]}. Reply in ${body?.language === "en" ? "English" : "Turkish"}.`;

      let analysisResponse: Response;
      try {
        analysisResponse = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent",
          {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-goog-api-key": geminiApiKey },
            body: JSON.stringify({
              contents: [{
                role: "user",
                parts: [
                  { file_data: { mime_type: job.mime_type, file_uri: job.gemini_file_uri } },
                  { text: prompt },
                ],
              }],
              generationConfig: { temperature: 0.1, maxOutputTokens: 1000, responseMimeType: "application/json" },
            }),
            signal: AbortSignal.timeout(65000),
          },
        );
      } catch (error) {
        if (error instanceof Error && error.name === "TimeoutError") {
          return json({ status: "failed", error: "Gemini analizi 65 saniyeyi aştı. Daha kısa bir video ile tekrar dene." }, 504);
        }
        throw error;
      }

      const result = await analysisResponse.json().catch(() => ({}));
      if (!analysisResponse.ok) {
        console.error("Gemini video analysis failed:", analysisResponse.status, result?.error?.status || "unknown", result?.error?.message || "");
        await removeGeminiFile(job.gemini_file_name, geminiApiKey);
        await removeJob(jobId, supabaseUrl, supabaseKey, authorization);
        return json({ status: "failed", error: "Gemini video analizini reddetti (HTTP " + analysisResponse.status + "). API model ve kullanım sınırlarını kontrol et." }, 502);
      }

      const rawText = result?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
      if (!rawText) {
        await removeGeminiFile(job.gemini_file_name, geminiApiKey);
        await removeJob(jobId, supabaseUrl, supabaseKey, authorization);
        return json({ status: "failed", error: "Gemini videodan analiz sonucu üretemedi." }, 502);
      }
      let parsed;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        console.error("Gemini returned invalid analysis JSON.");
        await removeGeminiFile(job.gemini_file_name, geminiApiKey);
        await removeJob(jobId, supabaseUrl, supabaseKey, authorization);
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

      await removeGeminiFile(job.gemini_file_name, geminiApiKey);
      await removeJob(jobId, supabaseUrl, supabaseKey, authorization);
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
