import { generateContentWithFreeFallback, detectGeminiQuotaType } from "../_shared/gemini.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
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
    const user = await userResponse.json();
    const url = new URL(req.url);
    const body = await req.json();
    const action = String(body.action || "");
    const language = body.language === "en" ? "English" : "Turkish";
    if (action === "chat") {
      const limitResponse = await fetch(supabaseUrl + "/rest/v1/rpc/claim_ai_chat_rate_limit", {
        method: "POST",
        headers: { apikey: supabaseAnonKey, Authorization: authorization, "Content-Type": "application/json" },
        body: "{}",
        signal: AbortSignal.timeout(10000),
      });
      if (!limitResponse.ok) {
        console.error("[VANTAGE][Security] Chat rate-limit RPC failed:", limitResponse.status);
        return json({ code: "AI_RATE_LIMIT_UNAVAILABLE", error: language === "English" ? "Chat is temporarily unavailable. Please try again shortly." : "Sohbet şu anda kullanılamıyor. Biraz sonra tekrar dene." }, 503);
      }
      const limit = await limitResponse.json().catch(() => ({}));
      if (limit?.status === "unauthorized") return json({ error: language === "English" ? "Please log in again." : "Lütfen yeniden giriş yap." }, 401);
      if (limit?.allowed !== true) {
        const retryAfterSeconds = Math.max(1, Number(limit?.retry_after_seconds) || 60);
        return json({
          code: "AI_USER_RATE_LIMIT",
          error: language === "English" ? "You have reached the limit of 20 chat messages per minute. Please try again shortly." : "Dakikada 20 sohbet mesajı sınırına ulaştın. Biraz sonra tekrar dene.",
          retryAfterSeconds,
        }, 429);
      }
    }
    if (action === "delete-file") {
      const name = String(body.name || "");
      if (!/^files\/[a-zA-Z0-9-]+$/.test(name)) return json({ error: "Invalid Gemini file ID." }, 400);
      const owned = await fetch(supabaseUrl + "/rest/v1/video_analysis_jobs?select=id&user_id=eq." + encodeURIComponent(user.id) + "&gemini_file_name=eq." + encodeURIComponent(name) + "&limit=1", {
        headers: { apikey: supabaseAnonKey, Authorization: authorization }, signal: AbortSignal.timeout(10000),
      });
      if (!owned.ok) return json({ error: "Could not verify video ownership for cleanup." }, 500);
      const rows = await owned.json();
      if (!Array.isArray(rows) || rows.length === 0) return json({ deleted: false, reason: "not_owned_or_already_removed" });
      const removed = await fetch(API + "/v1beta/" + name, { method: "DELETE", headers: { "x-goog-api-key": apiKey }, signal: AbortSignal.timeout(15000) });
      if (!removed.ok && removed.status !== 404) return json({ error: "Gemini temporary file cleanup failed (" + removed.status + ")." }, 502);
      await fetch(supabaseUrl + "/rest/v1/video_analysis_jobs?user_id=eq." + encodeURIComponent(user.id) + "&gemini_file_name=eq." + encodeURIComponent(name), {
        method: "DELETE", headers: { apikey: supabaseAnonKey, Authorization: authorization }, signal: AbortSignal.timeout(10000),
      });
      return json({ deleted: true });
    }
    if (action === "file-status") {
      const name = String(body.name || "");
      if (!/^files\/[a-zA-Z0-9-]+$/.test(name)) return json({ error: "Invalid Gemini file ID." }, 400);
      const ownershipResponse = await fetch(supabaseUrl + "/rest/v1/video_analysis_jobs?select=id&user_id=eq." + encodeURIComponent(user.id) + "&gemini_file_name=eq." + encodeURIComponent(name) + "&limit=1", { headers: { apikey: supabaseAnonKey, Authorization: authorization }, signal: AbortSignal.timeout(10000) });
      if (!ownershipResponse.ok) return json({ error: "Video ownership could not be verified." }, 500);
      const ownedJobs = await ownershipResponse.json();
      if (!Array.isArray(ownedJobs) || ownedJobs.length === 0) return json({ error: "This video does not belong to your account." }, 403);
      const response = await fetch(API + "/v1beta/" + name, { headers: { "x-goog-api-key": apiKey }, signal: AbortSignal.timeout(20000) });
      const data = await response.json();
      if (!response.ok) return json({ error: "Gemini file status (" + response.status + "): " + (data?.error?.message || "Unknown error") }, 502);
      return json({ file: data });
    }
    if (action === "analyze-video" || action === "analyze-frames" || action === "classify-video" || action === "synthesize-analysis" || action === "chat") {
      const fileUri = String(body.fileUri || ""), mimeType = String(body.mimeType || "video/mp4");
      if ((action === "analyze-video" || action === "classify-video") && !fileUri.startsWith("https://generativelanguage.googleapis.com/")) return json({ error: "A valid Gemini video file is required." }, 400);
      if (action === "chat" && fileUri && !fileUri.startsWith("https://generativelanguage.googleapis.com/")) return json({ error: "Invalid video reference." }, 400);
      if ((action === "analyze-video" || action === "classify-video" || action === "chat") && fileUri) {
        const ownershipResponse = await fetch(supabaseUrl + "/rest/v1/video_analysis_jobs?select=id&user_id=eq." + encodeURIComponent(user.id) + "&gemini_file_uri=eq." + encodeURIComponent(fileUri) + "&limit=1", { headers: { apikey: supabaseAnonKey, Authorization: authorization }, signal: AbortSignal.timeout(10000) });
        if (!ownershipResponse.ok) return json({ error: "Video ownership could not be verified." }, 500);
        const ownedJobs = await ownershipResponse.json();
        if (!Array.isArray(ownedJobs) || ownedJobs.length === 0) return json({ error: "This video does not belong to your account." }, 403);
      }
      let idempotencyKey = "";
      const failAnalysisRequest = async (failure: Record<string, unknown>) => {
        if ((action !== "analyze-video" && action !== "analyze-frames") || !idempotencyKey) return;
        try {
          const failed = await fetch(supabaseUrl + "/rest/v1/rpc/fail_ai_request", {
            method: "POST",
            headers: { apikey: supabaseAnonKey, Authorization: authorization, "Content-Type": "application/json" },
            body: JSON.stringify({ p_key: idempotencyKey, p_action: action, p_error: failure }),
            signal: AbortSignal.timeout(5000),
          });
          if (!failed.ok) console.warn("[VANTAGE][AI] Could not release failed analysis lock:", failed.status);
        } catch (error) {
          console.warn("[VANTAGE][AI] Failed analysis lock release error:", error);
        }
      };
      if (action === "analyze-video" || action === "analyze-frames") {
        idempotencyKey = String(body.idempotencyKey || "");
        if (!/^[0-9a-f-]{36}$/i.test(idempotencyKey)) {
          return json({ error: "Invalid analysis request ID. Please restart the analysis." }, 400);
        }
        const claimResponse = await fetch(supabaseUrl + "/rest/v1/rpc/claim_ai_request", {
          method: "POST",
          headers: { apikey: supabaseAnonKey, Authorization: authorization, "Content-Type": "application/json" },
          body: JSON.stringify({ p_key: idempotencyKey, p_action: action }),
          signal: AbortSignal.timeout(10000),
        });
        if (!claimResponse.ok) return json({ error: "Could not secure this analysis request. Please try again." }, 503);
        const claim = await claimResponse.json();
        if (claim?.status === "unauthorized") return json({ error: "Your session is invalid. Please log in again." }, 401);
        if (claim?.status === "invalid") return json({ error: "Invalid analysis request ID." }, 400);
        if (claim?.status === "processing") return json({ status: "processing", message: "This analysis request is already being processed." }, 202);
        if (claim?.status === "completed" && claim.response) return json(claim.response);
        if (claim?.status !== "claimed") return json({ error: "Could not claim this analysis request." }, 503);
      }

      const analysis = body.analysis && typeof body.analysis === "object" ? body.analysis : {};
      const question = String(body.question || "").slice(0, 1800);
      const history = Array.isArray(body.history) ? body.history.slice(-10) : [];
      const system = [
        "You are VANTAGE, an expert VALORANT VOD coach. Reply in the selected language ("+language+"). Be clear, natural, concise and evidence-based.",
        "Analyze only visible gameplay. Ignore audio, voice, music, FPS counters and unrelated overlays. Never invent actions, enemies, kills, round results, map locations, timestamps or measurements.",
        "Identify whether footage is a real match, practice range, edited montage/highlight or non-gameplay. For ordinary first-person VALORANT gameplay, a player-held weapon or hands, centered crosshair and standard combat HUD are sufficient to treat the recording as player POV unless clear spectator indicators contradict it. Do not demand proof of account identity or a special POV marker. If the footage is clearly observer/spectator, do not attribute those actions to the player; if identity is uncertain but first-person gameplay is clear, analyse the visible decisions and state that the report assumes this is the user's own recording. Verify ally/enemy identity using HUD/team evidence, not appearance or proximity alone.",
        "Prioritize meaningful moments across the whole supplied clip: duels, first contact, crosshair, movement, shooting, cover, utility, spike/round state, clutch decisions and round transitions. Skip routine seconds. For edited clips, analyze only identifiable gameplay and disclose limitations.",
        "Only report mistakes that are clearly supported by visible evidence and meaningful context. Harmless rotations, safe knife use, waiting and sensible repositioning are not mistakes. If evidence is insufficient, say exactly what cannot be assessed. Bots are targets, not enemies.",
        "Return valid JSON only, no markdown fences. Written coachMessage must contain no timestamps. Begin with a brief natural greeting and overall assessment. Put each confirmed mistake on its own bullet, bold the mistake and correction, then give specific practice steps. Do not pad with generic advice.",
        "Use this exact JSON shape: summary, videoType (full_gameplay|lightly_edited_gameplay|montage_or_highlight|practice_range|non_gameplay|uncertain), editSegments, coachMessage, spectator {mode,confidence,evidence}, playerPovSegments, rounds, combatEncounters, mistakes, limitations. For each combat encounter include timestampSeconds internally, outcome, observation, firstContact, crosshair, movement, shooting, coverAndPositioning, utility, improvement and confidence. For each mistake include timestampSeconds internally, evidence, whyItMatters, correction and confidence. Empty arrays are preferred to guesses."
      ].join(" ");
      const task = action === "analyze-frames"
        ? [
          "You are analysing ordered still frames extracted locally from a VALORANT recording. The original video file was NOT uploaded. Treat each frame timestamp as the exact source-video time. Inspect only what is visibly supported.",
          "Each supplied image is a composite evidence board: the full gameplay frame is on the left; an enlarged lower HUD strip is below it; the minimap crop is at upper-right; and the crosshair/center crop is at lower-right. Read each region independently and never mistake the enlarged crops for separate gameplay moments.",
          "Read HUD state (health, ammo, abilities, spike, round/score, kill feed) only when legible; detect scene changes; classify player POV versus spectator POV using the full visual context. A normal first-person weapon/hands view with centered crosshair and player combat HUD should count as player POV unless clear observer cues are present; do not require proof of the account owner's identity. Identify first enemy contact only when an opponent is visibly identifiable; assess angle holding only when repeated frames establish the held angle; identify trade opportunities only when ally/enemy identity and the death/engagement sequence are visible.",
          "Assess object positions and relationships (player view, opponents, teammates, spike, crosshair, HUD), camera/crosshair motion and scene changes only where multiple frames support it. Do not claim exact optical-flow vectors, coordinates, reaction times, hit rates or object tracking measurements unless directly measurable. Bots are targets, not enemies.",
          "For every mistake or combat encounter, provide concise evidence and evidenceFrames containing exact timestamps from the supplied list. confidenceScore must be 0-1. A mistake requires confidenceScore >= 0.78 and at least one matching evidenceFrames timestamp; movement, tracking, trade and timing claims require at least two frames. If evidence is incomplete, omit the claim and explain the limitation.",
          "Do not infer events between sampled frames. Scene-change flags and visual-change scores are local heuristics, not proof of a round transition. Confirm round/spike states from HUD evidence. Ignore audio entirely. Return ONLY JSON with keys summary, videoType, editSegments, coachMessage, spectator {mode,confidence,evidence}, playerPovSegments, rounds, combatEncounters, mistakes, limitations. For combatEncounters and mistakes include timestampSeconds, title, evidence, evidenceFrames, confidenceScore, firstContact, angleHolding, trade, crosshair, movement, shooting, coverAndPositioning, utility, improvement. Keep coachMessage free of timestamps and never claim more than the frames establish."
        ].join("\n")
        : action === "classify-video"
        ? ["Inspect the supplied video only to identify the game being played. Determine whether it is definitely VALORANT, another game, or uncertain. Look for distinctive VALORANT agents, weapon HUD, ability interface, minimap, round/spike UI, buy phase, kill feed and map design. Do not classify a video as VALORANT merely because it is a first-person shooter. Roblox gameplay must be identified as Roblox when recognizable. Return ONLY valid JSON: {\"isValorant\":true|false,\"detectedGame\":\"VALORANT|Roblox|Counter-Strike|Apex Legends|Other|Uncertain\",\"confidence\":\"high|medium|low\",\"evidence\":\"brief visible evidence\"}. If uncertain, set isValorant false. Do not perform coaching or detailed match analysis."].join("\\n")
        : action === "synthesize-analysis"
        ? ["Before writing, check whether the video duration and content contain enough meaningful, usable gameplay evidence. If not, clearly tell the player that there is nothing reliable to analyze and explain why; do not pad with generic praise, mistakes, or practice tips. If gameplay is assessable but no mistake is visible, explicitly say no clear mistake was confirmed. Produce ONE final integrated coaching report for the entire original video. All segment analyses are evidence fragments from the same recording, never separate reports. Never use headings or labels such as Bölüm 1, Bölüm 2, Part 1, Segment 1; begin with a natural short greeting such as Merhaba! and a brief overall summary. Write a single cohesive, detailed coachMessage in the selected language. When describing the player's mistakes or errors, make those parts stand out: wrap each important mistake, incorrect decision, bad positioning, crosshair-placement error, movement/shooting error, and its correction in Markdown bold using **...**. NEVER put all mistakes into one long sentence or one dense paragraph. Begin the coaching message with a natural, friendly greeting such as 'Merhaba!' followed by a brief 1-2 sentence overall summary of the player's performance. Every mistake should be described clearly without any timestamp, minute, second, timecode, or clock-style label. **Yapman gereken:** [one short, practical correction addressed directly to the player]. Use the exact moment internally to verify each mistake, but never include that time in user-facing text. Keep each mistake to 1-2 short sentences. After the mistakes, introduce up to 3 short practical next steps with a natural heading such as **Bir sonraki antrenmanda** (do NOT use the heading GELİŞTİRME PLANI). Use actual line breaks between every bullet. Keep the whole response concise, friendly, natural and easy to scan; avoid long paragraphs, repeated advice, stiff template language, and unnecessary subheadings. The greeting and short summary must come before the mistake bullets. Bold the mistake title and the key error/correction. After the mistakes, finish with up to three concise, footage-specific practice suggestions under a natural heading such as **Bir sonraki çalışmanda** or **Şimdi şunlara odaklan**. Vary the heading naturally; never use HATALARIM or GELİŞTİRME PLANI. If there are no confirmed mistakes, skip the mistake heading and list entirely and explicitly say that no clear mistake was confirmed in the visible footage. If the POV, image quality, or amount of evidence is insufficient, state exactly what cannot be assessed and why; do not fill the gap with generic praise or guessed performance claims. Praise only specific actions that are clearly visible. Do not bold praise or neutral text. Do not merely summarize that the player is practicing. Identify the footage type first. PRACTICE RANGE RULE: when the footage shows VALORANT practice range, bots, targets, weapon tests, recoil drills, aim drills or ability practice without a real match, set videoType to practice_range. Bots are training targets, not enemies. Do not invent rounds, kills, deaths, player-vs-player duels, match outcomes or match mistakes. Leave rounds and combatEncounters empty for pure practice footage. Give a genuinely useful technical breakdown based only on visible evidence: identify each clearly visible drill or activity; explain what the player is doing; assess crosshair height and placement, flick accuracy, target acquisition time if measurable, tracking smoothness, first-shot discipline, burst length, recoil compensation, reset between bursts, movement while shooting, counter-strafing, target switching, consistency and ability usage. For every observation, describe the visible evidence, why it matters, and exactly what to change, without displaying timestamps. Separate confirmed observations from uncertain impressions; do not invent numerical accuracy, reaction times or hit rates if they cannot be measured from the video. Do not display timestamps in the written report. End with a short, specific practice routine (3-5 drills) tailored to what was actually visible, including what to focus on and how to repeat it. Avoid generic filler such as only saying to keep practicing. Keep the report concise and scannable; prioritize short headings and separate bullet points over long paragraphs. Do not pad or repeat advice. For real matches, integrate confirmed rounds, fights and mistakes across all segments, deduplicate overlaps and preserve original full-video timestamps. Never invent actions. Return ONLY valid JSON with this structure: {summary: overall summary, videoType: full_gameplay|lightly_edited_gameplay|montage_or_highlight|practice_range|non_gameplay|uncertain, editSegments: [], coachMessage: one detailed unified coaching response without segment headings, spectator: {mode: spectator|player|mixed|unknown, confidence: high|medium|low, evidence: visible evidence}, playerPovSegments: [], rounds: [], combatEncounters: [], mistakes: [], limitations: uncertainties}. Use the selected language. No markdown fences.", "COMBINED SEGMENT EVIDENCE: " + JSON.stringify(analysis)].join("\\n")
        : action === "analyze-video"
        ? [
          "Analyze the entire supplied clip chronologically. First classify footage type and identify confirmed user POV. Review every meaningful visible engagement; never infer events between sampled frames.",
          body.analysisMode === "quick"
            ? "QUICK MODE: prioritize the highest-impact confirmed moments. Return at most 2 clear mistakes and at most 8 combat encounters. Keep coachMessage compact, with a short overall summary and up to 3 practical next steps. Do not spend output on minor or uncertain details."
            : "DETAILED MODE: provide a thorough but concise tactical review. Return up to 20 clearly supported combat encounters and up to 3 highest-impact mistakes. Explain crosshair, movement, shooting, positioning, utility and round context wherever visible; include tailored practice drills.",
          "Practice range: set videoType=practice_range, do not invent rounds or PvP fights, and assess only visible drills. Montage/editing: identify obvious cuts/replays and do not claim full-match coverage. If POV or evidence is unclear, mark unknown and exclude unsupported judgments.",
          "Return ONLY valid JSON with keys: summary, videoType, editSegments, coachMessage, spectator, playerPovSegments, rounds, combatEncounters, mistakes, limitations. Keep original-video timestamps in structured fields only; never display timestamps in coachMessage. Use the selected language. Do not invent accuracy, reaction-time or other numerical metrics."
        ].join("\\n")        : (fileUri ? "Answer the player using the attached original video, the structured analysis below, and recent chat. Inspect the requested moment directly when video is attached. Do not invent details." : "Continue the selected conversation as the player’s VALORANT coach. No video is attached in this request, so rely on the saved structured analysis if present and the recent chat history. If the player asks about a specific visual moment that is not described in the saved context, explain that you cannot verify that moment without the video; do not pretend to see it. For general gameplay, strategy, settings, practice, or follow-up questions, answer normally and specifically. Do not require the player to upload or analyse a video just to continue an existing conversation.") + "\\nSAVED ANALYSIS: " + JSON.stringify(analysis) + "\\nRECENT CHAT: " + JSON.stringify(history) + "\\nPLAYER QUESTION: " + question;
      const analysisScope = action === "analyze-video" ? "\\nANALYSIS SCOPE: Ignore the audio track completely. Do not transcribe speech, identify speakers, evaluate voice or sound, or use audio cues. Base analysis only on visible gameplay. Prioritize round starts and ends, scoreboard and round score, spike carried/dropped/planted state, visible ability availability/use, player POV versus spectator POV, and clear clutch situations when the footage proves them. Ignore FPS counters, performance overlays, player conversations, voice chat, music and unrelated overlays. Treat repeated or near-identical frames as one observation; do not report the same event more than once." : "";
      const parts: Array<Record<string, unknown>> = [{ text: system + "\\n" + task + analysisScope }];
      if (action === "analyze-frames") {
        const frames = Array.isArray(body.frameImages) ? body.frameImages : [];
        if (frames.length < 1 || frames.length > 8) return json({ error: "Frame batch must contain between 1 and 8 images." }, 400);
        const allowedTimes: number[] = [];
        for (const frame of frames) {
          const timestamp = Number(frame?.timestampSeconds);
          const image = String(frame?.image || "");
          const match = image.match(/^data:image\/(jpeg|webp|png);base64,([A-Za-z0-9+/=]+)$/);
          if (!Number.isFinite(timestamp) || timestamp < 0 || !match || match[2].length > 700000) return json({ error: "Invalid frame evidence payload." }, 400);
          allowedTimes.push(timestamp);
          parts.push({ text: "FRAME_TIMESTAMP_SECONDS=" + timestamp + "; LOCAL_SCENE_CHANGE_FLAG=" + Boolean(frame.sceneChange) + "; LOCAL_VISUAL_CHANGE_SCORE=" + Number(frame.visualChange || 0) });
          parts.push({ inline_data: { mime_type: "image/" + match[1], data: match[2] } });
        }
        parts.push({ text: "VALID_FRAME_TIMESTAMPS_SECONDS=" + JSON.stringify(allowedTimes) + ". Use only these exact timestamps in evidenceFrames." });
      }
      if (fileUri) {
        const videoPart: Record<string, unknown> = { file_data: { mime_type: mimeType, file_uri: fileUri } };
        if (action === "analyze-video") {
          const requestedFps = Number(body.videoFps);
          const fps = Number.isFinite(requestedFps) ? Math.min(8, Math.max(1, requestedFps)) : 2;
          videoPart.video_metadata = { fps };
        }
        parts.push(videoPart);
      }
      const quickAnalysis = (action === "analyze-video" || action === "analyze-frames") && body.analysisMode === "quick";
      const generationConfig = action === "classify-video" ? { temperature: 0.1, maxOutputTokens: 250, responseMimeType: "application/json" } : (action === "analyze-video" || action === "analyze-frames") ? { temperature: 0.25, maxOutputTokens: quickAnalysis ? 3000 : 5200, responseMimeType: "application/json" } : action === "synthesize-analysis" ? { temperature: 0.45, maxOutputTokens: 4200, responseMimeType: "application/json" } : { temperature: 0.6, maxOutputTokens: 1200 };
      const requestBody = JSON.stringify({ contents: [{ role: "user", parts }], generationConfig });
      const requestStartedAt = Date.now();
      console.info("[VANTAGE][Timing] Gemini isteği başladı", { action, mode: body.analysisMode || "n/a", videoFps: body.videoFps || null, promptChars: system.length + task.length, requestBytes: new TextEncoder().encode(requestBody).length, maxOutputTokens: generationConfig.maxOutputTokens });
      const attempt = await generateContentWithFreeFallback(
        apiKey,
        requestBody,
        130000,
        "ai-coach:" + action,
      );
      const response = attempt.response;
      const data = attempt.data;
      const selectedModel = attempt.model;
      const lastError = attempt.error;
      if (!response?.ok) {
        const elapsedMs = Date.now() - requestStartedAt;
        const diagnostic = {
          code: !response && attempt.timedOut ? "GEMINI_TIMEOUT" : !response ? "GEMINI_NETWORK_ERROR" : "GEMINI_REQUEST_FAILED",
          model: selectedModel,
          httpStatus: response?.status || null,
          elapsedMs,
          error: String(lastError || "Unknown Gemini error").slice(0, 500),
        };
        console.error("[VANTAGE][Timing] Gemini isteği başarısız", { action, mode: body.analysisMode || "n/a", totalMs: elapsedMs, model: selectedModel, httpStatus: response?.status || null });
        console.error("[VANTAGE][Gemini] Analysis request failed:", diagnostic);
        await failAnalysisRequest(diagnostic);
        if (!response && attempt.timedOut) return json({ ...diagnostic, error: "Gemini yanıtı zaman aşımına uğradı. Biraz sonra tekrar dene." }, 504);
        console.error("[VANTAGE][Gemini] Tüm modeller başarısız. Son model=" + selectedModel + " HTTP=" + response?.status + " hata=" + lastError, data);
        const quotaType = response?.status === 429 ? detectGeminiQuotaType(data) : null;
        if (quotaType === "minute") {
          return json({ code: "AI_MINUTE_QUOTA_EXCEEDED", error: language === "Turkish" ? "VANTAGE'ın dakikalık AI analiz kotası doldu. Lütfen bir dakika sonra tekrar dene." : "VANTAGE's per-minute AI analysis quota has been reached. Please try again in a minute." }, 429);
        }
        if (quotaType === "daily") {
          return json({ code: "AI_DAILY_QUOTA_EXCEEDED", error: language === "Turkish" ? "VANTAGE'ın günlük AI analiz kotası doldu. Kota yenilendiğinde tekrar deneyebilirsin." : "VANTAGE's daily AI analysis quota has been reached. Please try again when it resets." }, 429);
        }
        if (response?.status === 429) {
          return json({ code: "AI_QUOTA_OR_CAPACITY_EXCEEDED", error: language === "Turkish" ? "VANTAGE'ın AI kullanım kapasitesi şu anda dolu. Lütfen biraz sonra tekrar dene." : "VANTAGE's AI capacity is currently exhausted. Please try again shortly." }, 429);
        }
        return json({ code: diagnostic.code, model: diagnostic.model, httpStatus: diagnostic.httpStatus, elapsedMs: diagnostic.elapsedMs, error: "Gemini modellerinin hiçbiri şu anda yanıt vermedi. Son denenen model: " + selectedModel + ". HTTP " + (response?.status || "NETWORK") + ": " + (lastError || "Bilinmeyen hata") + ". Biraz sonra tekrar deneyin." }, 502);
      }
      console.info("[VANTAGE][Timing] Gemini yanıtı alındı", { action, mode: body.analysisMode || "n/a", model: selectedModel, elapsedMs: Date.now() - requestStartedAt, promptChars: system.length + task.length, outputTokens: Number(data?.usageMetadata?.candidatesTokenCount || 0) });
      const text = data.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || "").join("").trim();
      if (!text) return json({ error: "Gemini returned an empty response." }, 502);
      if (action === "chat") return json({ text });
      let parsed: unknown;
      try { parsed = JSON.parse(text); } catch {
        const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
        try { parsed = JSON.parse(cleaned); } catch { return json({ error: "Gemini video response was not valid JSON.", raw: text.slice(0, 1000) }, 502); }
      }
      if (action === "classify-video") return json({ classification: parsed });
      const responsePayload = { analysis: parsed };
      if (action === "analyze-video" || action === "analyze-frames") {
        if (action === "analyze-frames") {
          const validTimes = (Array.isArray(body.frameImages) ? body.frameImages : []).map((frame: any) => Number(frame.timestampSeconds)).filter((time: number) => Number.isFinite(time));
          const validEvidence = (items: any[]) => items.filter((item: any) => {
            const confidence = Number(item?.confidenceScore ?? 0);
            const refs = Array.isArray(item?.evidenceFrames) ? item.evidenceFrames.map(Number) : [];
            const matched = refs.filter((time: number) => validTimes.some((allowed: number) => Math.abs(allowed - time) <= 0.15));
            const evidence = String(item?.evidence || "").trim();
            const multiFrameRequired = Boolean(item?.trade || item?.firstContact || item?.angleHolding) || /movement|tracking|trade|first.?contact|reaction|swing|peek|reposition/i.test(String(item?.title || "") + " " + String(item?.improvement || ""));
            return confidence >= 0.78 && evidence.length >= 18 && matched.length >= (multiFrameRequired ? 2 : 1);
          }).map((item: any) => {
            const evidenceFrames = item.evidenceFrames.map(Number).filter((time: number) => validTimes.some((allowed: number) => Math.abs(allowed - time) <= 0.15));
            const timestamp = Number(item.timestampSeconds);
            return { ...item, timestampSeconds: validTimes.some((allowed: number) => Math.abs(allowed - timestamp) <= 0.15) ? timestamp : evidenceFrames[0], evidenceFrames };
          });
          if (parsed && typeof parsed === "object") {
            const checked = parsed as Record<string, any>;
            checked.mistakes = validEvidence(Array.isArray(checked.mistakes) ? checked.mistakes : []);
            checked.combatEncounters = validEvidence(Array.isArray(checked.combatEncounters) ? checked.combatEncounters : []);
            checked.rounds = (Array.isArray(checked.rounds) ? checked.rounds : []).filter((item: any) => String(item?.evidence || "").trim().length >= 18 && Number(item?.confidenceScore || 0) >= 0.78 && Array.isArray(item?.evidenceFrames) && item.evidenceFrames.some((time: number) => validTimes.some((allowed: number) => Math.abs(allowed - Number(time)) <= 0.15))).map((item: any) => { const refs = item.evidenceFrames.map(Number).filter((time: number) => validTimes.some((allowed: number) => Math.abs(allowed - time) <= 0.15)); return { ...item, startSeconds: refs[0], evidenceFrames: refs }; });
            checked.playerPovSegments = (Array.isArray(checked.playerPovSegments) ? checked.playerPovSegments : []).filter((item: any) => String(item?.evidence || "").trim().length >= 18 && Number(item?.confidenceScore || 0) >= 0.78 && Array.isArray(item?.evidenceFrames) && item.evidenceFrames.some((time: number) => validTimes.some((allowed: number) => Math.abs(allowed - Number(time)) <= 0.15))).map((item: any) => { const refs = item.evidenceFrames.map(Number).filter((time: number) => validTimes.some((allowed: number) => Math.abs(allowed - time) <= 0.15)).sort((a: number,b: number) => a-b); return { ...item, startSeconds: refs[0], endSeconds: refs[refs.length-1], evidenceFrames: refs }; });
            if (!checked.spectator || !String(checked.spectator.evidence || "").trim() || !["high", "medium"].includes(String(checked.spectator.confidence || "").toLowerCase()) || !checked.playerPovSegments.length) checked.spectator = { mode: "unknown", confidence: "low", evidence: "Insufficient visual evidence to confirm POV." };
            checked.editSegments = [];
            const verifiedMistakes = checked.mistakes;
            const verifiedEncounters = checked.combatEncounters;
            const languageIsEnglish = language === "English";
            const lines = verifiedMistakes.slice(0, 4).map((item: any) => "- " + String(item.title || "Confirmed mistake") + ": " + String(item.evidence) + " " + String(item.correction || item.improvement || ""));
            const encounterLines = verifiedEncounters.slice(0, 5).map((item: any) => "- " + String(item.title || "Confirmed encounter") + ": " + String(item.evidence) + " " + String(item.improvement || ""));
            checked.coachMessage = lines.length || encounterLines.length
              ? (languageIsEnglish ? "Only findings supported by the selected frames are included.\n" : "Yalnızca seçilen karelerle desteklenen bulgular eklendi.\n") + [...lines, ...encounterLines].join("\n")
              : (languageIsEnglish ? "No gameplay mistake or combat event passed the visual-evidence and confidence checks in the selected frames. This does not prove that no mistake occurred between sampled frames." : "Seçilen karelerde görsel kanıt ve güven kontrollerini geçen bir oyun hatası veya çatışma doğrulanamadı. Bu, örneklenmeyen kareler arasında hata olmadığı anlamına gelmez.");
            checked.summary = languageIsEnglish
              ? verifiedMistakes.length + " confirmed mistakes and " + verifiedEncounters.length + " confirmed encounters passed evidence checks."
              : verifiedMistakes.length + " doğrulanmış hata ve " + verifiedEncounters.length + " doğrulanmış çatışma kanıt kontrollerini geçti.";
            checked.limitations = [String(checked.limitations || "").trim(), "Only selected local frames were reviewed; events between frames cannot be verified."].filter(Boolean).join(" ");
          }
        }
        const completeResponse = await fetch(supabaseUrl + "/rest/v1/rpc/complete_ai_request", {
          method: "POST",
          headers: { apikey: supabaseAnonKey, Authorization: authorization, "Content-Type": "application/json" },
          body: JSON.stringify({ p_key: idempotencyKey, p_action: action, p_response: responsePayload }),
          signal: AbortSignal.timeout(10000),
        });
        if (!completeResponse.ok || (await completeResponse.json()) !== true) {
          console.error("[VANTAGE][Security] Could not persist idempotent analysis result:", completeResponse.status);
          return json({ error: "Analysis completed but could not be safely saved. Please retry shortly." }, 503);
        }
      }
      return json(responsePayload);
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
