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

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  try {
    const authorization = req.headers.get("Authorization");
    if (!authorization?.startsWith("Bearer ")) return json({ error: "Giriş yapmalısın." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const geminiApiKey = Deno.env.get("GEMINI_API_KEY");
    const model = Deno.env.get("GEMINI_MODEL") || "gemini-3.5-flash";

    if (!supabaseUrl || !supabaseAnonKey || !geminiApiKey) {
      console.error("Coach function is missing required environment variables.");
      return json({ error: "Koç şu anda yapılandırılmamış." }, 503);
    }

    const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { "apikey": supabaseAnonKey, "Authorization": authorization },
    });
    if (!userResponse.ok) return json({ error: "Oturumun geçerli değil. Yeniden giriş yap." }, 401);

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

    const systemText = `You are Vantage, a personal Valorant coach. Reply in ${language}. Give practical, accurate advice about Valorant mechanics, maps, agents, utility, positioning, decisions, crosshair placement, aim and practice. Be friendly, concise and specific. Ask a short follow-up question when important context is missing. Never claim you watched or analyzed a video unless video content is explicitly provided in the conversation. Do not invent patch details or game facts; say when you are unsure. Keep the answer appropriate for a young audience.`;

    let geminiResponse: Response;
    try {
      geminiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": geminiApiKey },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemText }] },
            contents,
            generationConfig: { temperature: 0.5, maxOutputTokens: 500 },
          }),
          signal: AbortSignal.timeout(35000),
        },
      );
    } catch (error) {
      if (error instanceof Error && error.name === "TimeoutError") {
        return json({ error: "Yanıt 35 saniye içinde gelmedi. Tekrar deneyebilirsin." }, 504);
      }
      throw error;
    }

    const result = await geminiResponse.json().catch(() => ({}));
    if (!geminiResponse.ok) {
      console.error("Gemini request failed:", geminiResponse.status, result?.error?.status || "unknown");
      return json({ error: "Gemini yanıt veremedi. Biraz sonra tekrar dene." }, 502);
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
