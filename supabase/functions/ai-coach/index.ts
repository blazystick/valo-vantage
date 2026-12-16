const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-upload-session, x-upload-offset, x-upload-command",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const MODEL = "gemini-3.8-flash";
const API = "https://generativelanguage.googleapis.com";
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) return json({ error: "GEMINI_API_KEY secret is not configured." }, 500);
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
      if (!fileUri.startsWith("https://generativelanguage.googleapis.com/")) return json({ error: "A valid Gemini video file is required." }, 400);
      const analysis = body.analysis && typeof body.analysis === "object" ? body.analysis : {};
      const question = String(body.question || "").slice(0, 1800);
      const history = Array.isArray(body.history) ? body.history.slice(-10) : [];
      const system = [
        "You are an expert Valorant VOD analyst. Inspect the uploaded video itself; never invent unseen events.",
        "Classify player POV vs spectator using visible HUD/camera evidence; return confidence.",
        "Find every reliably visible round start/end from buy phase, round timer, transitions, result screens and spike UI. Give timestamps in seconds; mark uncertain boundaries rather than guessing.",
        "Return the three most impactful visible mistakes with timestamp, evidence, impact and practical correction. Prefer fewer certain findings.",
        "Reply in " + language + ". Keep all text concise."
      ].join(" ");
      const task = action === "analyze-video"
        ? ["Review the FULL video. Return only JSON:",'{"summary":"brief","spectator":{"mode":"spectator|player|unknown","confidence":"high|medium|low","evidence":"brief"},"rounds":[{"number":1,"startSeconds":0,"endSeconds":90,"result":"won|lost|unknown","summary":"brief"}],"mistakes":[{"title":"brief","timestampSeconds":12.5,"evidence":"visible event","whyItMatters":"impact","correction":"action","confidence":"high|medium|low"}],"limitations":"brief"}',"Include all reliably detected rounds and up to 3 mistakes. All timestamps are seconds from video start. Do not guess. No markdown fences."].join("\n")
        : "Answer using the actual video and analysis. Inspect the video for moments not described in the analysis. Never invent timestamps.\nANALYSIS: " + JSON.stringify(analysis) + "\nRECENT CHAT: " + JSON.stringify(history) + "\nPLAYER QUESTION: " + question;
      const parts = [{ text: system + "\n" + task }, { file_data: { mime_type: mimeType, file_uri: fileUri }, videoMetadata: { fps: 1.0 } }];
      const generationConfig = action === "analyze-video" ? { temperature: 0.1, maxOutputTokens: 3800, responseMimeType: "application/json" } : { temperature: 0.35, maxOutputTokens: 1000 };
      const requestBody = JSON.stringify({ contents: [{ role: "user", parts }], generationConfig });
      const models = action === "analyze-video" ? [MODEL, MODEL, "gemini-3.5-flash-lite"] : [MODEL, MODEL];
      let response: Response | null = null;
      let data: any = {};
      for (let attempt = 0; attempt < models.length; attempt++) {
        if (attempt > 0) await new Promise(resolve => setTimeout(resolve, attempt === 1 ? 1800 : 3200));
        response = await fetch(API + "/v1beta/models/" + models[attempt] + ":generateContent", { method: "POST", headers: { "x-goog-api-key": apiKey, "Content-Type": "application/json" }, body: requestBody, signal: AbortSignal.timeout(95000) });
        data = await response.json().catch(() => ({}));
        if (response.ok) break;
        const retryable = response.status === 429 || response.status === 500 || response.status === 502 || response.status === 503 || response.status === 504;
        if (!retryable || attempt === models.length - 1) break;
        console.warn("Gemini temporarily unavailable; retrying with", models[attempt + 1], response.status);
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