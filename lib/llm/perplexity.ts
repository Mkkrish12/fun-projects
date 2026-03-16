/**
 * Perplexity Sonar API – cited AI answers for GEO evidence.
 * Returns answer text + citations array (URLs).
 */

const PERPLEXITY_BASE = "https://api.perplexity.ai";

export interface PerplexityMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface PerplexityResponse {
  answer: string;
  citations: string[];
}

export async function perplexityChat(
  query: string,
  apiKey: string,
  options: { model?: string; max_tokens?: number } = {}
): Promise<PerplexityResponse> {
  const res = await fetch(`${PERPLEXITY_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: options.model ?? "sonar",
      messages: [{ role: "user", content: query }],
      max_tokens: options.max_tokens ?? 1024,
      temperature: 0.2,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Perplexity API error ${res.status}: ${err}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{
      message?: { content?: string };
      citations?: string[];
    }>;
    citations?: string[];
  };

  const content = data.choices?.[0]?.message?.content?.trim() ?? "";
  const citations = Array.isArray(data.citations)
    ? data.citations
    : Array.isArray(data.choices?.[0]?.citations)
      ? data.choices[0].citations
      : [];

  return { answer: content, citations };
}
