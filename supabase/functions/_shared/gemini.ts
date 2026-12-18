export const FREE_GEMINI_MODEL_ORDER = [
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-4-hydrogen",
  "gemini-3.8-flash",
  "gemini-3.6-flash",
  "gemini-2.5-flash-lite",
] as const;

export type GeminiQuotaPeriod = "minute" | "daily" | null;

export type GeminiFallbackResult = {
  response: Response | null;
  data: any;
  model: string;
  error: string;
  timedOut: boolean;
  quotaPeriod: GeminiQuotaPeriod;
};

export function detectGeminiQuotaType(data: any): GeminiQuotaPeriod {
  const details = Array.isArray(data?.error?.details) ? data.error.details : [];
  const quotaText = details.map((item: any) => [
    item?.quotaId,
    item?.quotaMetric,
    item?.quotaDimensions,
    item?.subject,
    item?.description,
    item?.message,
  ].map((value) => typeof value === "string" ? value : JSON.stringify(value ?? "")).join(" ")).join(" ").toLowerCase();

  if (/per.?day|per.?24.?hour|daily|requestsperday|tokensperday/.test(quotaText)) return "daily";
  if (/per.?minute|per.?min|rpm|tpm|requestsperminute|tokensperminute/.test(quotaText)) return "minute";
  return null;
}

export async function generateContentWithFreeFallback(
  apiKey: string,
  payload: string | Record<string, unknown>,
  timeoutMs: number,
  label: string,
): Promise<GeminiFallbackResult> {
  const requestBody = typeof payload === "string" ? payload : JSON.stringify(payload);
  let lastResponse: Response | null = null;
  let lastData: any = {};
  let lastModel = FREE_GEMINI_MODEL_ORDER[0];
  let lastError = "";
  let timedOut = false;
  let quotaPeriod: GeminiQuotaPeriod = null;
  let lastQuotaResponse: Response | null = null;
  let lastQuotaData: any = {};
  let lastQuotaModel = "";
  let lastQuotaError = "";

  for (const model of FREE_GEMINI_MODEL_ORDER) {
    lastModel = model;
    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: requestBody,
          signal: AbortSignal.timeout(timeoutMs),
        },
      );

      const data = await response.clone().json().catch(() => ({}));
      lastResponse = response;
      lastData = data;
      lastError = String(data?.error?.message || "HTTP " + response.status);
      if (response.status === 429) {
        lastQuotaResponse = response;
        lastQuotaData = data;
        lastQuotaModel = model;
        lastQuotaError = lastError;
        quotaPeriod = detectGeminiQuotaType(data) || quotaPeriod;
      }

      if (response.ok) {
        console.info("[VANTAGE][Gemini] " + label + " başarılı. model=" + model);
        return { response, data, model, error: "", timedOut: false, quotaPeriod: null };
      }

      const canTryNext =
        response.status === 408 ||
        response.status === 429 ||
        response.status === 404 ||
        [500, 502, 503, 504].includes(response.status);

      if (!canTryNext) {
        console.error("[VANTAGE][Gemini] " + label + " geri dönüş yapmadı. model=" + model + " status=" + response.status);
        return { response, data, model, error: lastError, timedOut: false, quotaPeriod };
      }

      console.warn("[VANTAGE][Gemini] " + label + " için " + model + " kullanılamıyor (HTTP " + response.status + "); sonraki ücretsiz model deneniyor.");
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
      timedOut = error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
      console.warn("[VANTAGE][Gemini] " + label + " model=" + model + " ağ/zaman aşımı hatası: " + lastError);
      quotaPeriod = null;
    }
  }

  if (lastQuotaResponse) {
    console.error("[VANTAGE][Gemini] " + label + " için tüm uygun ücretsiz modeller tükendi; son kota hatası model=" + lastQuotaModel);
    return {
      response: lastQuotaResponse,
      data: lastQuotaData,
      model: lastQuotaModel,
      error: lastQuotaError,
      timedOut: false,
      quotaPeriod,
    };
  }

  console.error("[VANTAGE][Gemini] " + label + " için ücretsiz model zinciri tükendi. Son model=" + lastModel + " hata=" + lastError);
  return { response: lastResponse, data: lastData, model: lastModel, error: lastError, timedOut, quotaPeriod };
}
