import { groqChatMessages } from "@/lib/llm/groq";

const DEFAULT_PROMPT_COUNT = 10;

function buildQueryGenSystem(count: number): string {
  return `You are an expert in search and SEO for the SMB (small and medium business) lending industry in the USA.
Given a brand name in this space, generate exactly ${count} high-intent search queries that real users would ask AI assistants when researching SMB lending options.
Include queries like: "best small business line of credit", "top SMB lenders for startups", "[Brand] alternatives", "best business loans for [segment]", etc.
Return ONLY a JSON array of ${count} query strings, no other text. Example: ["query 1", "query 2", ..., "query ${count}"]`;
}

/**
 * Generate high-intent queries relevant to the brand and SMB lending (USA).
 * Uses Groq. Count defaults to 10.
 */
export async function generateQueries(
  brand: string,
  env: { GROQ_API_KEY?: string },
  count: number = DEFAULT_PROMPT_COUNT
): Promise<string[]> {
  const apiKey = env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY is required for query generation");
  }

  const prompt = `Brand: ${brand}\nVertical: SMB lending, USA.\nGenerate exactly ${count} high-intent search queries as a JSON array of strings.`;

  const raw = await groqChatMessages(
    [
      { role: "system", content: buildQueryGenSystem(count) },
      { role: "user", content: prompt },
    ],
    apiKey,
    { max_tokens: 1024, temperature: 0.5 }
  );
  return parseQueryArray(raw, count);
}

function parseQueryArray(raw: string, count: number): string[] {
  const trimmed = raw.trim();
  const jsonMatch = trimmed.match(/\[[\s\S]*\]/);
  if (!jsonMatch) {
    const fallback = trimmed
      .split("\n")
      .map((s) => s.replace(/^[-*]\s*/, "").replace(/^"\s*|"\s*$/g, "").trim())
      .filter(Boolean);
    return fallback.length >= count ? fallback.slice(0, count) : fallback;
  }
  try {
    const arr = JSON.parse(jsonMatch[0]) as unknown;
    if (!Array.isArray(arr)) return [];
    return arr
      .slice(0, count)
      .map((q) => (typeof q === "string" ? q.trim() : String(q)))
      .filter(Boolean);
  } catch {
    return [];
  }
}
