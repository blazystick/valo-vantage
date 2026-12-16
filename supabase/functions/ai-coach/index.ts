const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const apiKey = Deno.env.get("GEMINI_API_KEY");
    if (!apiKey) return json({ error: "GEMINI_API_KEY secret is not configured." }, 500);

    const body = await req.json();
    const action = body.action === "chat" ? "chat" : "enrich";
    const language = body.language === "en" ? "English" : "Turkish";
    const findings = Array.isArray(body.findings) ? body.findings.slice(0, 3) : [];
    const metrics = body.metrics && typeof body.metrics === "object" ? body.metrics : {};
    const context = String(body.context || "").slice(0, 7000);
    const question = String(body.question || "").slice(0, 1200);

    if (action === "enrich" && !findings.length) return json({ error: "No analysis findings provided." }, 400);
    if (action === "chat" && !question.trim()) return json({ error: "Question is required." }, 400);

    const system = [
      "You are VANTAGE, a careful Valorant gameplay coach.",
      "You did NOT see the video. You only receive timestamps, heuristic labels and pixel-difference metrics from sampled frames.",
      "Never claim to have identified enemies, crosshair placement, shots, kills, abilities, positioning, round decisions or a definite gameplay mistake.",
      "Pixel changes can be caused by camera movement, effects, scene changes or other visual events. Treat every inference as tentative.",
      "Give useful, concise coaching hypotheses and practical drills. Clearly distinguish measured visual evidence from speculation.",
      "Do not invent details. If the data is insufficient, say so.",
      "Reply in " + language + "."
    ].join(" ");

    const task = action === "enrich"
      ? "Add a short AI coach interpretation to this local video analysis. Mention the strongest pattern, give one practical training suggestion, and add a cautious one-sentence comment for each finding using its timestamp. Keep it concise and grounded only in the supplied data.\nFINDINGS: " + JSON.stringify(findings) + "\nMETRICS: " + JSON.stringify(metrics) + "\nLOCAL ANALYSIS CONTEXT: " + context
      : "Answer the player's question using only the supplied analysis context. Be helpful and specific, but do not pretend the visual metrics prove a tactical mistake. If asked about something not measured, explain the limitation and suggest what evidence would be needed.\nANALYSIS CONTEXT: " + context + "\nPLAYER QUESTION: " + question;

    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" + encodeURIComponent(apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: task }] }],
        generationConfig: { temperature: 0.45, maxOutputTokens: action === "chat" ? 550 : 650 }
      }),
      signal: AbortSignal.timeout(65000)
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("Gemini API error:", response.status, data);
      const providerMessage = data?.error?.message || "Google Gemini API isteği reddetti.";
      return json({ error: "Gemini API (" + response.status + "): " + providerMessage.slice(0, 500) }, 502);
    }

    const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("").trim();
    if (!text) return json({ error: "AI returned an empty response." }, 502);
    return json({ text });
  } catch (error) {
    console.error("AI coach function error:", error);
    const detail = error instanceof Error ? error.message : String(error);
    return json({ error: "AI coach: " + detail.slice(0, 400) }, 500);
  }
});

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" }
  });
}
