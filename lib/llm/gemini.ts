/**
 * Google Gemini API – free tier for GEO audit answers and extraction.
 * Uses REST generateContent endpoint.
 */

const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta";

export async function geminiChat(
  prompt: string,
  apiKey: string,
  options: { model?: string; systemInstruction?: string } = {}
): Promise<string> {
  const model = options.model ?? "gemini-1.5-flash";
  const url = `${GEMINI_BASE}/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const body: Record<string, unknown> = {
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
    generationConfig: {
      maxOutputTokens: 2048,
      temperature: 0.3,
    },
  };

  if (options.systemInstruction) {
    body.systemInstruction = {
      parts: [{ text: options.systemInstruction }],
    };
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Gemini API error ${res.status}: ${err}`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };

  const text =
    data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? "";
  return text;
}
