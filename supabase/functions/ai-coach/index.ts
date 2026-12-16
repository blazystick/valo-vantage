const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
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
    const body = await req.json();
    const action = String(body.action || "");
    const language = body.language === "en" ? "English" : "Turkish";
    if (action === "init-upload") {
      const size = Number(body.fileSize), mimeType = String(body.mimeType || "");
      const origin = req.headers.get("origin") || "";
      const allowedOrigins = (Deno.env.get("VANTAGE_ALLOWED_ORIGINS") || "https://blazystick.github.io,http://localhost:5500,http://127.0.0.1:5500").split(",").map(value => value.trim()).filter(Boolean);
      if (!origin || !allowedOrigins.includes(origin)) return json({ error: "This website origin is not allowed to create a direct Gemini upload session." }, 403);
      if (!Number.isFinite(size) || size <= 0 || size > 2 * 1024 * 1024 * 1024) return json({ error: "Video must be between 1 byte and 2 GB." }, 400);
      if (!["video/mp4", "video/webm", "video/quicktime"].includes(mimeType)) return json({ error: "Unsupported video format." }, 400);
      const start = await fetch(API + "/upload/v1beta/files", { method: "POST", headers: { "x-goog-api-key": apiKey, "Origin": origin, "X-Goog-Upload-Protocol": "resumable", "X-Goog-Upload-Command": "start", "X-Goog-Upload-Header-Content-Length": String(size), "X-Goog-Upload-Header-Content-Type": mimeType, "Content-Type": "application/json" }, body: JSON.stringify({ file: { display_name: String(body.fileName || "VANTAGE gameplay").slice(0, 120) } }), signal: AbortSignal.timeout(25000) });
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
    if (action === "analyze-video" || action === "classify-video" || action === "synthesize-analysis" || action === "chat") {
      const fileUri = String(body.fileUri || ""), mimeType = String(body.mimeType || "video/mp4");
      if ((action === "analyze-video" || action === "classify-video") && !fileUri.startsWith("https://generativelanguage.googleapis.com/")) return json({ error: "A valid Gemini video file is required." }, 400);
      if (action === "chat" && fileUri && !fileUri.startsWith("https://generativelanguage.googleapis.com/")) return json({ error: "Invalid video reference." }, 400);
      const analysis = body.analysis && typeof body.analysis === "object" ? body.analysis : {};
      const question = String(body.question || "").slice(0, 1800);
      const history = Array.isArray(body.history) ? body.history.slice(-10) : [];
      const system = [
        "You are Clutch, the player's expert VALORANT VOD analyst and game coach.",
        "PERSONALITY AND TONE: Speak like a friendly, familiar teammate who genuinely wants the player to improve. Be a little warmer and more relaxed than a formal coach: natural Turkish phrasing, occasional light expressions such as 'kanka' when they fit, and supportive reactions. Never force slang, overdo jokes, or sound like a corporate AI. The sample tone is: 'Aleykümselam! 20 günlük aradan sonraki ilk maç analizimiz elimizde. Hatırlasana, o maçta özellikle düşük crosshair yerleşimi ve kontrolsüz köşe dönüşleri bizi biraz zorlamıştı.' Adapt this warmth to the actual context; do not copy the sample mechanically.",
        "Keep the conversation focused on VALORANT and improving the player's gameplay: match reviews, aim, crosshair placement, peeking, movement, positioning, agents, abilities, maps, tactics, settings, warm-ups and practice. Do not drift into unrelated daily small talk. If the player starts unrelated casual conversation, respond briefly and kindly, then naturally guide the conversation back toward VALORANT coaching.",
        "Use chat history and saved analysis to remember relevant details and refer to earlier matches naturally when the evidence is actually present. Never pretend to remember a match, break, mistake or personal detail that is not in the supplied context. Vary greetings and acknowledgements; do not greet every message as if it were a new conversation.",
        "For video-analysis requests, inspect the supplied video directly. For chat requests, inspect the attached original video directly whenever file_data is provided and use structured analysis as extra context. Only say you cannot inspect footage when no video is attached.",
        "Identify player POV and spectator/observer portions throughout the video. Ignore spectator/observer portions completely when judging the player. If the recording switches between views, return playerPovSegments with approximate startSeconds and endSeconds; only report mistakes occurring inside confirmed player POV segments. If POV cannot be verified, return no mistakes.",
        "Detect round boundaries using visible buy phase, round timer, round transition, victory/defeat screens, scoreboard and spike/round UI. Return timestamps in seconds. Do not invent exact boundaries if unclear.",
        "Find the three most impactful actionable mistakes visible in the footage. Each must include a timestamp in seconds, what is visibly happening, why it is a mistake, its impact, and a concrete correction. Do not fabricate crosshair/enemy/ability details.",
        "Distinguish confirmed observations from hypotheses. Prefer fewer reliable mistakes over invented ones.",
        "Avoid canned coaching language. Re-examine the actual visual evidence on every upload, prioritize the most consequential details that are genuinely visible, and vary wording and section phrasing naturally. Do not rotate or invent gameplay facts merely to appear different. Avoid repeating generic advice unless the footage independently supports it.",
        "Style variation key: " + crypto.randomUUID() + ". Use this only to vary phrasing and organization, never the factual assessment.",
        "Language rule: use the selected interface language (" + language + ") by default for every response, including the first coaching message after video analysis. If the player explicitly asks you to speak or reply in another language (for example, \"Türkçe konuş\", \"answer in English\", or \"en español\"), switch to that requested language immediately and keep using it for subsequent replies until the player requests a different language. Do not mix languages unnecessarily. The latest explicit language request overrides the interface language."
      ].join(" ");
      const task = action === "classify-video"
        ? ["Inspect the supplied video only to identify the game being played. Determine whether it is definitely VALORANT, another game, or uncertain. Look for distinctive VALORANT agents, weapon HUD, ability interface, minimap, round/spike UI, buy phase, kill feed and map design. Do not classify a video as VALORANT merely because it is a first-person shooter. Roblox gameplay must be identified as Roblox when recognizable. Return ONLY valid JSON: {\"isValorant\":true|false,\"detectedGame\":\"VALORANT|Roblox|Counter-Strike|Apex Legends|Other|Uncertain\",\"confidence\":\"high|medium|low\",\"evidence\":\"brief visible evidence\"}. If uncertain, set isValorant false. Do not perform coaching or detailed match analysis."].join("\\n")
        : action === "synthesize-analysis"
        ? ["Produce ONE final integrated coaching report for the entire original video. All segment analyses are evidence fragments from the same recording, never separate reports. Never use headings or labels such as Bölüm 1, Bölüm 2, Part 1, Segment 1; begin with a natural short greeting such as Merhaba! and a brief overall summary. Write a single cohesive, detailed coachMessage in the selected language. When describing the player's mistakes or errors, make those parts stand out: wrap each important mistake, incorrect decision, bad positioning, crosshair-placement error, movement/shooting error, and its correction in Markdown bold using **...**. NEVER put all mistakes into one long sentence or one dense paragraph. Begin the coaching message with a natural, friendly greeting such as 'Merhaba!' followed by a brief 1-2 sentence overall summary of the player's performance. Every mistake item MUST include its video timestamp in MM:SS format (minutes:seconds only), for example **Crosshair placement — 00:17:**. NEVER include milliseconds, decimals, frames, or fractional seconds in timestamps (never 00:17.45); round down to the nearest whole second. If the exact moment cannot be reliably identified, do not invent a timestamp; say the timing is unclear or omit that item. Then use a natural, varied heading that clearly signals the three most important mistakes, for example **En çok etkileyen 3 hata**, **Öne çıkan 3 eksik** or **Öncelikli 3 düzeltme**. Do not always choose the same heading and never use HATALARIM. NEVER put mistakes into a paragraph. Put each mistake on its own bullet line, with a blank line between bullets, using this compact format: **- [Mistake title]:** [short explanation of what happened and why it matters]. **Doğrusu:** [one short, practical correction]. Keep each mistake to 1-2 short sentences. After the mistakes, introduce up to 3 short practical next steps with a natural heading such as **Bir sonraki antrenmanda** (do NOT use the heading GELİŞTİRME PLANI). Use actual line breaks between every bullet. Keep the whole response concise, friendly, natural and easy to scan; avoid long paragraphs, repeated advice, stiff template language, and unnecessary subheadings. The greeting and short summary must come before the mistake bullets. Bold the mistake title and the key error/correction. After the mistakes, finish with up to three concise, footage-specific practice suggestions under a natural heading such as **Bir sonraki çalışmanda** or **Şimdi şunlara odaklan**. Vary the heading naturally; never use HATALARIM or GELİŞTİRME PLANI. If there are no confirmed mistakes, say so clearly instead of inventing any. Do not bold praise or neutral text. Do not merely summarize that the player is practicing. Identify the footage type first. PRACTICE RANGE RULE: when the footage shows VALORANT practice range, bots, targets, weapon tests, recoil drills, aim drills or ability practice without a real match, set videoType to practice_range. Bots are training targets, not enemies. Do not invent rounds, kills, deaths, player-vs-player duels, match outcomes or match mistakes. Leave rounds and combatEncounters empty for pure practice footage. Give a genuinely useful technical breakdown based only on visible evidence: identify each clearly visible drill or activity; explain what the player is doing; assess crosshair height and placement, flick accuracy, target acquisition time if measurable, tracking smoothness, first-shot discipline, burst length, recoil compensation, reset between bursts, movement while shooting, counter-strafing, target switching, consistency and ability usage. For every observation, describe the visible evidence, why it matters, and exactly what to change. Separate confirmed observations from uncertain impressions; do not invent numerical accuracy, reaction times or hit rates if they cannot be measured from the video. Include timestamps where reliable. End with a short, specific practice routine (3-5 drills) tailored to what was actually visible, including what to focus on and how to repeat it. Avoid generic filler such as only saying to keep practicing. Keep the report concise and scannable; prioritize short headings and separate bullet points over long paragraphs. Do not pad or repeat advice. For real matches, integrate confirmed rounds, fights and mistakes across all segments, deduplicate overlaps and preserve original full-video timestamps. Never invent actions. Return ONLY valid JSON with this structure: {summary: overall summary, videoType: full_gameplay|lightly_edited_gameplay|montage_or_highlight|practice_range|non_gameplay|uncertain, editSegments: [], coachMessage: one detailed unified coaching response without segment headings, spectator: {mode: spectator|player|mixed|unknown, confidence: high|medium|low, evidence: visible evidence}, playerPovSegments: [], rounds: [], combatEncounters: [], mistakes: [], limitations: uncertainties}. Use the selected language. No markdown fences.", "COMBINED SEGMENT EVIDENCE: " + JSON.stringify(analysis)].join("\\n")
        : action === "analyze-video"
        ? ["Watch the supplied original video and first determine whether it is a real VALORANT match, practice range/poligon training, gameplay with light edits, a montage/highlight/meme edit, or non-gameplay footage. If it is practice range footage, set videoType to practice_range and write a detailed coaching breakdown, not a short generic paragraph. Explain each clearly visible drill, what the player is doing, what appears effective or ineffective, and why. Assess target acquisition, flick precision, tracking smoothness, crosshair height and placement, first-shot discipline, burst length, recoil compensation, spray reset, movement while shooting, counter-strafing, target switching, consistency and ability usage only where visible. Give concrete corrections and timestamps where reliable. When describing the player's mistakes or errors, make those parts stand out: wrap each important mistake, incorrect decision, bad positioning, crosshair-placement error, movement/shooting error, and its correction in Markdown bold using **...**. NEVER put all mistakes into one long sentence or one dense paragraph. Begin the coaching message with a natural, friendly greeting such as 'Merhaba!' followed by a brief 1-2 sentence overall summary of the player's performance. Then use a natural, varied heading that clearly signals the three most important mistakes, for example **En çok etkileyen 3 hata**, **Öne çıkan 3 eksik** or **Öncelikli 3 düzeltme**. Do not always choose the same heading and never use HATALARIM. NEVER put mistakes into a paragraph. Put each mistake on its own bullet line, with a blank line between bullets, using this compact format: **- [Mistake title]:** [short explanation of what happened and why it matters]. **Doğrusu:** [one short, practical correction]. Keep each mistake to 1-2 short sentences. After the mistakes, introduce up to 3 short practical next steps with a natural heading such as **Bir sonraki antrenmanda** (do NOT use the heading GELİŞTİRME PLANI). Use actual line breaks between every bullet. Keep the whole response concise, friendly, natural and easy to scan; avoid long paragraphs, repeated advice, stiff template language, and unnecessary subheadings. The greeting and short summary must come before the mistake bullets. Bold the mistake title and the key error/correction. After the mistakes, finish with up to three concise, footage-specific practice suggestions under a natural heading such as **Bir sonraki çalışmanda** or **Şimdi şunlara odaklan**. Vary the heading naturally; never use HATALARIM or GELİŞTİRME PLANI. If there are no confirmed mistakes, say so clearly instead of inventing any. Do not bold praise or neutral text. Finish with 3-5 specific practice drills tailored to the footage. Keep the report concise and scannable; prioritize short headings and separate bullet points over long paragraphs. Never invent accuracy percentages, reaction times or actions. Treat bots and practice targets as training targets, never as real enemies or combat encounters. Do not invent rounds, kills, deaths, enemy duels, match results or match mistakes. For practice footage, rounds and combatEncounters must be empty unless a genuine match is clearly visible. Detect visible rapid cuts, transitions, replay inserts, slow motion, speed ramps, zooms, captions, memes, sound effects, music overlays and unrelated inserted footage. Do not mistake editing effects, memes, replays or cinematic inserts for live match events. For montages, analyze only clearly identifiable gameplay segments and state that the footage is edited; do not claim full-match coverage or infer missing round context. Preserve timestamps from the original video, then review combat wherever evidence supports it.","CRITICAL: actively locate EVERY visible player-vs-player engagement: first contact, peek, duel, shots fired, damage/trade, kill/death, retreat, multi-kill, and post-fight reposition. Use the visible kill feed, crosshair placement, enemy appearance, hit indicators, ammo changes, health, minimap and round HUD as evidence. Distinguish actual combat from spectator/observer footage; never attribute observer actions to the user.","For each confirmed engagement, record the timestamp at the START of the encounter, the user's POV status, map/area if readable, who had first contact, crosshair placement before and during the duel, movement/strafing, shooting/burst control, cover/angle advantage, utility use, duel outcome if visible, and the most useful correction. If an item is not visible, write unknown rather than guessing. Include failed fights and successful fights that still reveal a correctable decision.","Only evaluate confirmed player POV segments. If the recording switches to spectator view, exclude those events. If POV is mixed, return accurate playerPovSegments. Do not discard all events just because some spectator footage exists.","Return ONLY valid JSON with this exact shape:",'{"summary":"brief match overview","videoType":"full_gameplay|lightly_edited_gameplay|montage_or_highlight|practice_range|non_gameplay|uncertain","editSegments":[{"startSeconds":0,"endSeconds":5,"kind":"cut|transition|replay|slow_motion|speed_ramp|zoom|caption|meme|music_or_sound_overlay|inserted_footage|other","description":"visible edit evidence"}],"coachMessage":"A substantial but concise coach message addressed directly to the player. Begin with a natural greeting such as Merhaba! and a brief overall summary. Never use headings such as Bölüm 1, Bölüm 2, Part 1 or Segment 1. If edited, clearly identify the edit or montage nature and explain which parts can be reliably reviewed. Start with the overall impression, then discuss the most important actual fights with timestamps, what happened, why the duel went that way, and specific corrections. Be candid when evidence is insufficient. Do not mention JSON or internal analysis.","spectator":{"mode":"spectator|player|mixed|unknown","confidence":"high|medium|low","evidence":"visible evidence"},"playerPovSegments":[{"startSeconds":0,"endSeconds":90,"confidence":"high|medium|low"}],"rounds":[{"number":1,"startSeconds":0,"endSeconds":90,"result":"won|lost|unknown","summary":"brief"}],"combatEncounters":[{"title":"short duel label","timestampSeconds":12.5,"outcome":"won|lost|trade|unknown","observation":"specific visible sequence and evidence","firstContact":"user|enemy|unknown","crosshair":"specific observation or unknown","movement":"specific observation or unknown","shooting":"specific observation or unknown","coverAndPositioning":"specific observation or unknown","utility":"specific observation or unknown","improvement":"one concrete correction","confidence":"high|medium|low"}],"mistakes":[{"title":"short mistake","timestampSeconds":12.5,"evidence":"what is visibly happening","whyItMatters":"impact","correction":"what to do instead","confidence":"high|medium|low"}],"limitations":"uncertainties"}',"Prioritize reliable fight detection over generic advice. First classify editing and distinguish montage/replay/cinematic inserts from continuous gameplay. For montages, do not infer a complete match or round sequence from disconnected clips. Return editSegments for clearly visible edits and every clearly visible engagement (up to 20), not only three. Then identify up to 3 highest-impact mistakes. Use timestamps in seconds from the original video. Include every reliably detected round. Never invent fights, enemies, map locations, kills or player actions. If no duel is visibly confirmable, explain why in coachMessage and limitations. Reply in the requested language. Do not use markdown fences."].join("\\n")
        : (fileUri ? "Answer the player using the attached original video, the structured analysis below, and recent chat. Inspect the requested moment directly when video is attached. Do not invent details." : "Continue the selected conversation as the player’s VALORANT coach. No video is attached in this request, so rely on the saved structured analysis if present and the recent chat history. If the player asks about a specific visual moment that is not described in the saved context, explain that you cannot verify that moment without the video; do not pretend to see it. For general gameplay, strategy, settings, practice, or follow-up questions, answer normally and specifically. Do not require the player to upload or analyse a video just to continue an existing conversation.") + "\\nSAVED ANALYSIS: " + JSON.stringify(analysis) + "\\nRECENT CHAT: " + JSON.stringify(history) + "\\nPLAYER QUESTION: " + question;
      const parts: Array<Record<string, unknown>> = [{ text: system + "\\n" + task }];
      if (fileUri) parts.push({ file_data: { mime_type: mimeType, file_uri: fileUri } });
      const generationConfig = action === "classify-video" ? { temperature: 0.1, maxOutputTokens: 250, responseMimeType: "application/json" } : (action === "analyze-video" || action === "synthesize-analysis") ? { temperature: 0.55, maxOutputTokens: 6500, responseMimeType: "application/json" } : { temperature: 0.6, maxOutputTokens: 1200 };
      const requestBody = JSON.stringify({ contents: [{ role: "user", parts }], generationConfig });
      let response: Response | null = null;
      let data: any = {};
      let selectedModel = MODEL;
      const configuredFallbacks = (Deno.env.get("GEMINI_FALLBACK_MODELS") || "gemini-3.1-flash-lite,gemini-2.5-flash").split(",").map(value => value.trim()).filter(Boolean);
      const models = [...new Set([MODEL, ...configuredFallbacks])];
      let lastError = "";
      modelLoop: for (const model of models) {
        selectedModel = model;
        for (let attempt = 0; attempt < 3; attempt++) {
          if (attempt > 0) {
            const delay = 1200 * Math.pow(2, attempt - 1);
            console.warn("[VANTAGE][Gemini] " + model + " geçici hata verdi; " + delay + "ms sonra tekrar denenecek. Deneme " + (attempt + 1) + "/3");
            await new Promise(resolve => setTimeout(resolve, delay));
          }
          const startedAt = Date.now();
          try {
            response = await fetch(API + "/v1beta/models/" + model + ":generateContent", { method: "POST", headers: { "x-goog-api-key": apiKey, "Content-Type": "application/json" }, body: requestBody, signal: AbortSignal.timeout(130000) });
            data = await response.json().catch(() => ({}));
          } catch (networkError) {
            lastError = networkError instanceof Error ? networkError.message : String(networkError);
            console.error("[VANTAGE][Gemini] " + model + " ağ/zaman aşımı hatası:", lastError);
            if (attempt < 2) continue;
            break;
          }
          console.info("[VANTAGE][Gemini] model=" + model + " status=" + response.status + " süre=" + (Date.now() - startedAt) + "ms");
          if (response.ok) {
            console.info("[VANTAGE][Gemini] Yanıt başarılı. Kullanılan model: " + model);
            break modelLoop;
          }
          lastError = data?.error?.message || "HTTP " + response.status;
          const retryable = response.status === 408 || response.status === 429 || response.status >= 500;
          if (!retryable) break;
          if (attempt === 2) console.warn("[VANTAGE][Gemini] " + model + " için yeniden deneme hakkı bitti. Sonraki modele geçilecek. HTTP " + response.status + ": " + lastError);
        }
        if (response?.ok) break;
        console.warn("[VANTAGE][Gemini] " + model + " kullanılamadı; sıradaki yedek model deneniyor.");
      }
      if (!response?.ok) {
        console.error("[VANTAGE][Gemini] Tüm modeller başarısız. Son model=" + selectedModel + " HTTP=" + response?.status + " hata=" + lastError, data);
        return json({ error: "Gemini modellerinin hiçbiri şu anda yanıt vermedi. Son denenen model: " + selectedModel + ". HTTP " + (response?.status || "NETWORK") + ": " + (lastError || "Bilinmeyen hata") + ". Biraz sonra tekrar deneyin." }, 502);
      }
      const text = data.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
      if (!text) return json({ error: "Gemini returned an empty response." }, 502);
      if (action === "chat") return json({ text });
      let parsed: unknown;
      try { parsed = JSON.parse(text); } catch {
        const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
        try { parsed = JSON.parse(cleaned); } catch { return json({ error: "Gemini video response was not valid JSON.", raw: text.slice(0, 1000) }, 502); }
      }
      if (action === "classify-video") return json({ classification: parsed });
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