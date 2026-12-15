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

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  let geminiFileName = "";
  let storagePath = "";
  let storageAuth = "";
  let supabaseUrl = "";
  let supabaseKey = "";

  try {
    const authorization = req.headers.get("Authorization") || "";
    if (!authorization.startsWith("Bearer ")) return json({ error: "Giriş yapmalısın." }, 401);

    supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    supabaseKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const geminiApiKey = Deno.env.get("GEMINI_API_KEY") || "";
    const model = Deno.env.get("GEMINI_MODEL") || "gemini-3.5-flash";
    if (!supabaseUrl || !supabaseKey || !geminiApiKey) {
      return json({ error: "Video analizi yapılandırılmamış." }, 503);
    }

    const userResponse = await fetch(supabaseUrl + "/auth/v1/user", {
      headers: { apikey: supabaseKey, Authorization: authorization },
    });
    if (!userResponse.ok) return json({ error: "Oturumun geçerli değil. Yeniden giriş yap." }, 401);
    const user = await userResponse.json();

    const body = await req.json();
    storagePath = String(body?.storagePath || "");
    const mimeType = String(body?.mimeType || "");
    const size = Number(body?.size || 0);
    if (!storagePath.startsWith(user.id + "/") || storagePath.includes("..")) {
      return json({ error: "Video yolu geçersiz." }, 400);
    }
    if (!["video/mp4", "video/webm", "video/quicktime"].includes(mimeType)) {
      return json({ error: "MP4, MOV veya WEBM video yüklemelisin." }, 400);
    }
    if (!Number.isFinite(size) || size <= 0 || size > 500 * 1024 * 1024) {
      return json({ error: "Video en fazla 500 MB olabilir." }, 400);
    }

    storageAuth = authorization;
    const encodedPath = storagePath.split("/").map(encodeURIComponent).join("/");
    const videoResponse = await fetch(
      supabaseUrl + "/storage/v1/object/vantage-videos/" + encodedPath,
      { headers: { apikey: supabaseKey, Authorization: authorization } },
    );
    if (!videoResponse.ok || !videoResponse.body) {
      return json({ error: "Yüklenen video okunamadı. Tekrar yüklemeyi dene." }, 400);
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
    });
    if (!startResponse.ok) {
      console.error("Gemini upload start failed:", startResponse.status);
      return json({ error: "Video Gemini'ye gönderilemedi." }, 502);
    }
    const uploadUrl = startResponse.headers.get("x-goog-upload-url");
    if (!uploadUrl) return json({ error: "Gemini yükleme adresi alınamadı." }, 502);

    const uploadResponse = await fetch(uploadUrl, {
      method: "POST",
      headers: {
        "Content-Length": String(size),
        "X-Goog-Upload-Offset": "0",
        "X-Goog-Upload-Command": "upload, finalize",
        "Content-Type": mimeType,
      },
      body: videoResponse.body,
    });
    if (!uploadResponse.ok) {
      console.error("Gemini video upload failed:", uploadResponse.status);
      return json({ error: "Video Gemini'ye yüklenemedi." }, 502);
    }

    const uploadResult = await uploadResponse.json();
    const file = uploadResult?.file;
    if (!file?.name || !file?.uri) return json({ error: "Gemini video dosyasını doğrulayamadı." }, 502);
    geminiFileName = file.name;

    let currentFile = file;
    for (let attempt = 0; currentFile.state === "PROCESSING" && attempt < 24; attempt++) {
      await wait(5000);
      const statusResponse = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/" + geminiFileName,
        { headers: { "x-goog-api-key": geminiApiKey } },
      );
      if (!statusResponse.ok) break;
      currentFile = await statusResponse.json();
    }
    if (currentFile.state !== "ACTIVE") {
      return json({ error: "Video işlenemedi veya işlem zaman aşımına uğradı. Daha kısa bir kayıt deneyebilirsin." }, 504);
    }

    const prompt = `You are a precise Valorant gameplay analyst. Review the attached full match recording and identify the player's three most important observable gameplay mistakes. Focus on decisions, positioning, crosshair placement when clearly visible, timing, utility use, trading, peeking and awareness. Do not criticize teammates. Do not invent events or infer details that are not visible. Return fewer than three if fewer than three clear mistakes are visible. For every mistake return: title (short), seconds (number of seconds from the start of the video), timestamp (MM:SS), explanation (what happened and why it was a mistake), and improvement (what the player should do instead). Use the video timeline, not round time. Return only valid JSON in this exact shape: {"mistakes":[{"title":"...","seconds":0,"timestamp":"00:00","explanation":"...","improvement":"..."}]}. Reply in ${body?.language === "en" ? "English" : "Turkish"}.`;

    const analysisResponse = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": geminiApiKey },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ file_data: { mime_type: file.mimeType || mimeType, file_uri: file.uri } }, { text: prompt }] }],
          generationConfig: { temperature: 0.2, maxOutputTokens: 1400, responseMimeType: "application/json" },
        }),
        signal: AbortSignal.timeout(120000),
      },
    );
    const analysisResult = await analysisResponse.json().catch(() => ({}));
    if (!analysisResponse.ok) {
      console.error("Gemini video analysis failed:", analysisResponse.status, analysisResult?.error?.status || "unknown");
      return json({ error: "Gemini videoyu analiz edemedi. Biraz sonra tekrar dene." }, 502);
    }
    const rawText = analysisResult?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
    if (!rawText) return json({ error: "Videodan analiz sonucu alınamadı." }, 502);
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      console.error("Gemini returned invalid analysis JSON.");
      return json({ error: "Analiz sonucu okunamadı. Tekrar dene." }, 502);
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
    return json({ mistakes });
  } catch (error) {
    console.error("Video analysis function error:", error);
    return json({ error: error instanceof Error && error.name === "TimeoutError" ? "Video analizi zaman aşımına uğradı. Daha kısa bir kayıt dene." : "Video analizi sırasında bir hata oluştu." }, 500);
  } finally {
    if (geminiFileName) {
      const key = Deno.env.get("GEMINI_API_KEY") || "";
      await fetch("https://generativelanguage.googleapis.com/v1beta/" + geminiFileName, {
        method: "DELETE", headers: { "x-goog-api-key": key },
      }).catch(() => {});
    }
    if (storagePath && storageAuth && supabaseUrl && supabaseKey) {
      const encodedPath = storagePath.split("/").map(encodeURIComponent).join("/");
      await fetch(supabaseUrl + "/storage/v1/object/vantage-videos/" + encodedPath, {
        method: "DELETE", headers: { apikey: supabaseKey, Authorization: storageAuth },
      }).catch(() => {});
    }
  }
});
