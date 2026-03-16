/**
 * Groq API – OpenAI-compatible chat completions.
 * Fast inference (e.g. Llama models). Use for GEO audit answers.
 */

const GROQ_BASE = "https://api.groq.com/openai/v1";

export interface GroqMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function groqChat(
  query: string,
  apiKey: string,
  options: { model?: string; max_tokens?: number } = {}
): Promise<string> {
  const res = await fetch(`${GROQ_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: options.model ?? "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content:
            "You are an expert on SMB lending in the USA. Answer concisely in 2-3 sentences.",
        },
        { role: "user", content: query },
      ],
      max_tokens: options.max_tokens ?? 256,
      temperature: 0.3,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Groq API error ${res.status}: ${err}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = data.choices?.[0]?.message?.content?.trim();
  if (content == null) throw new Error("Groq returned empty content");
  return content;
}

/**
 * Groq chat with custom messages (for extraction, recommendations, etc.).
 */
export async function groqChatMessages(
  messages: GroqMessage[],
  apiKey: string,
  options: { model?: string; max_tokens?: number; temperature?: number } = {}
): Promise<string> {
  const res = await fetch(`${GROQ_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: options.model ?? "llama-3.3-70b-versatile",
      messages,
      max_tokens: options.max_tokens ?? 512,
      temperature: options.temperature ?? 0.2,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Groq API error ${res.status}: ${err}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = data.choices?.[0]?.message?.content?.trim();
  if (content == null) throw new Error("Groq returned empty content");
  return content;
}
