const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-upload-session, x-upload-offset, x-upload-command",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const MODEL = Deno.env.get("GEMINI_MODEL") || "gemini-3.5-flash-lite";
const API = "https://generativelanguage.googleapis.com";
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const apiKey = Deno.env.get("GEMINI_API_KEY");
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    if (!apiKey) return json({ error: "GEMINI_API_KEY secret is not configured." }, 500);
    const authorization = req.headers.get("Authorization") || "";
    if (!authorization.startsWith("Bearer ") || !supabaseUrl || !supabaseAnonKey) return json({ error: "Please log in first." }, 401);
    const userResponse = await fetch(supabaseUrl + "/auth/v1/user", { headers: { apikey: supabaseAnonKey, Authorization: authorization } });
    if (!userResponse.ok) return json({ error: "Your session is invalid. Please log in again." }, 401);
    const url = new URL(req.url);
    if (url.searchParams.get("action") === "upload-chunk") {
      const uploadUrl = req.headers.get("x-upload-session");
      const offset = req.headers.get("x-upload-offset") || "0";
      const command = req.headers.get("x-upload-command") || "upload";
      if (!uploadUrl || !uploadUrl.startsWith("https://generativelanguage.googleapis.com/")) return json({ error: "Invalid Gemini upload session." }, 400);
      const bytes = await req.arrayBuffer();
      const upstream = await fetch(uploadUrl, { method: "POST", headers: { "Content-Length": String(bytes.byteLength), "X-Goog-Upload-Offset": offset, "X-Goog-Upload-Command": command }, body: bytes, signal: AbortSignal.timeout(55000) });
      const raw = await upstream.text();
      if (!upstream.ok) return json({ error: "Gemini file upload (" + upstream.status + "): " + raw.slice(0, 700) }, 502);
      let data: unknown = {}; try { data = raw ? JSON.parse(raw) : {}; } catch { data = { raw }; }
      return json(data);
    }
    const body = await req.json();
    const action = String(body.action || "");
    const language = body.language === "en" ? "English" : "Turkish";
    if (action === "init-upload") {
      const size = Number(body.fileSize), mimeType = String(body.mimeType || "");
      if (!Number.isFinite(size) || size <= 0 || size > 500 * 1024 * 1024) return json({ error: "Video must be between 1 byte and 500 MB." }, 400);
      if (!["video/mp4", "video/webm", "video/quicktime"].includes(mimeType)) return json({ error: "Unsupported video format." }, 400);
      const start = await fetch(API + "/upload/v1beta/files", { method: "POST", headers: { "x-goog-api-key": apiKey, "X-Goog-Upload-Protocol": "resumable", "X-Goog-Upload-Command": "start", "X-Goog-Upload-Header-Content-Length": String(size), "X-Goog-Upload-Header-Content-Type": mimeType, "Content-Type": "application/json" }, body: JSON.stringify({ file: { display_name: String(body.fileName || "VANTAGE gameplay").slice(0, 120) } }), signal: AbortSignal.timeout(25000) });
      if (!start.ok) return json({ error: "Gemini upload initialization (" + start.status + "): " + (await start.text()).slice(0, 600) }, 502);
      const uploadUrl = start.headers.get("x-goog-upload-url");
      if (!uploadUrl) return json({ error: "Gemini did not return a resumable upload URL." }, 502);
      return json({ uploadUrl });
    }
    if (action === "file-status") {
      const name = String(body.name || "");
      if (!/^files\/[a-zA-Z0-9-]+$/.test(name)) return json({ error: "Invalid Gemini file ID." }, 400);
      const response = await fetch(API + "/v1beta/" + name, { headers: { "x-goog-api-key": apiKey }, signal: AbortSignal.timeout(20000) });
      const data = await response.json();
      if (!response.ok) return json({ error: "Gemini file status (" + response.status + "): " + (data?.error?.message || "Unknown error") }, 502);
      return json({ file: data });
    }
    if (action === "analyze-video" || action === "chat") {
      const fileUri = String(body.fileUri || ""), mimeType = String(body.mimeType || "video/mp4");
      if (action === "analyze-video" && !fileUri.startsWith("https://generativelanguage.googleapis.com/")) return json({ error: "A valid Gemini video file is required." }, 400);
      if (action === "chat" && fileUri && !fileUri.startsWith("https://generativelanguage.googleapis.com/")) return json({ error: "Invalid video reference." }, 400);
      const analysis = body.analysis && typeof body.analysis === "object" ? body.analysis : {};
      const question = String(body.question || "").slice(0, 1800);
      const history = Array.isArray(body.history) ? body.history.slice(-10) : [];
      const system = [
        "You are VANTAGE, an expert Valorant VOD analyst and coach.",
        "For video-analysis requests, inspect the supplied video directly. For chat requests, inspect the attached original video directly whenever file_data is provided and use structured analysis as extra context. Only say you cannot inspect footage when no video is attached.",
        "Identify player POV and spectator/observer portions throughout the video. Ignore spectator/observer portions completely when judging the player. If the recording switches between views, return playerPovSegments with approximate startSeconds and endSeconds; only report mistakes occurring inside confirmed player POV segments. If POV cannot be verified, return no mistakes.",
        "Detect round boundaries using visible buy phase, round timer, round transition, victory/defeat screens, scoreboard and spike/round UI. Return timestamps in seconds. Do not invent exact boundaries if unclear.",
        "Find the three most impactful actionable mistakes visible in the footage. Each must include a timestamp in seconds, what is visibly happening, why it is a mistake, its impact, and a concrete correction. Do not fabricate crosshair/enemy/ability details.",
        "Distinguish confirmed observations from hypotheses. Prefer fewer reliable mistakes over invented ones. Reply in " + language + "."
      ].join(" ");
      const task = action === "analyze-video"
        ? ["Watch and analyse the supplied original video directly from beginning to end. Do not analyse a sparse set of still images.","Return ONLY valid JSON with this exact shape:",'{"summary":"short overall review","spectator":{"mode":"spectator|player|mixed|unknown","confidence":"high|medium|low","evidence":"visible evidence"},"playerPovSegments":[{"startSeconds":0,"endSeconds":90,"confidence":"high|medium|low"}],"rounds":[{"number":1,"startSeconds":0,"endSeconds":90,"result":"won|lost|unknown","summary":"brief"}],"mistakes":[{"title":"short mistake","timestampSeconds":12.5,"evidence":"what is visibly happening","whyItMatters":"impact","correction":"what to do instead","confidence":"high|medium|low"}],"limitations":"uncertainties"}',"Return up to 3 mistakes, ordered by impact. Include all reliably detected rounds. Timestamps must be numeric seconds from the start of the uploaded video. For unknown spectator status use mode unknown. Do not use markdown fences."].join("\\n")
        : "Answer the player using the attached original video and the structured analysis below. Inspect the requested moment directly when video is attached. Do not invent details.\\nANALYSIS: " + JSON.stringify(analysis) + "\\nRECENT CHAT: " + JSON.stringify(history) + "\\nPLAYER QUESTION: " + question;
      const parts: Array<Record<string, unknown>> = [{ text: system + "\\n" + task }];
      if (fileUri) parts.push({ file_data: { mime_type: mimeType, file_uri: fileUri } });
      const generationConfig = action === "analyze-video" ? { temperature: 0.2, maxOutputTokens: 6500, responseMimeType: "application/json" } : { temperature: 0.45, maxOutputTokens: 1200 };
      const requestBody = JSON.stringify({ contents: [{ role: "user", parts }], generationConfig });
      let response: Response | null = null;
      let data: any = {};
      for (let attempt = 0; attempt < 2; attempt++) {
        if (attempt > 0) await new Promise(resolve => setTimeout(resolve, 1500));
        response = await fetch(API + "/v1beta/models/" + MODEL + ":generateContent", { method: "POST", headers: { "x-goog-api-key": apiKey, "Content-Type": "application/json" }, body: requestBody, signal: AbortSignal.timeout(130000) });
        data = await response.json().catch(() => ({}));
        if (response.ok) break;
        const retryable = response.status === 429 || response.status === 500 || response.status === 502 || response.status === 503 || response.status === 504;
        if (!retryable || attempt === 1) break;
        console.warn("Gemini temporarily unavailable; retrying the same fast model.", response.status);
      }
      if (!response?.ok) { console.error("Gemini video API error:", response?.status, data); return json({ error: "Gemini API (" + response?.status + "): " + (data?.error?.message || "Request failed").slice(0, 700) }, 502); }
      const text = data.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
      if (!text) return json({ error: "Gemini returned an empty response." }, 502);
      if (action === "chat") return json({ text });
      let parsed: unknown;
      try { parsed = JSON.parse(text); } catch {
        const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
        try { parsed = JSON.parse(cleaned); } catch { return json({ error: "Gemini video response was not valid JSON.", raw: text.slice(0, 1000) }, 502); }
      }
      return json({ analysis: parsed });
    }
    return json({ error: "Unknown action." }, 400);
  } catch (error) {
    console.error("VANTAGE Gemini function error:", error);
    const detail = error instanceof Error ? error.message : String(error);
    return json({ error: "AI coach: " + detail.slice(0, 500) }, 500);
  }
});
function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
}