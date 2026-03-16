/**
 * OpenAI Chat Completions client.
 * Used for query generation, entity extraction, and optional "answer" for GEO audit.
 */

const OPENAI_BASE = "https://api.openai.com/v1";

export interface OpenAIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface OpenAICompletionOptions {
  model?: string;
  max_tokens?: number;
  temperature?: number;
}

export async function openaiChat(
  messages: OpenAIMessage[],
  apiKey: string,
  options: OpenAICompletionOptions = {}
): Promise<string> {
  const res = await fetch(`${OPENAI_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: options.model ?? "gpt-4o-mini",
      messages,
      max_tokens: options.max_tokens ?? 2048,
      temperature: options.temperature ?? 0.3,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenAI API error ${res.status}: ${err}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = data.choices?.[0]?.message?.content?.trim();
  if (content == null) throw new Error("OpenAI returned empty content");
  return content;
}
