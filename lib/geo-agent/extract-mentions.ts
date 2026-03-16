import type { ExtractedMention } from "@/lib/types";
import { groqChatMessages } from "@/lib/llm/groq";

const EXTRACT_SYSTEM = `You analyze AI/search responses for mentions of a specific brand and its competitors in the SMB lending space.
Given the brand name and a text response, output a JSON object with:
- brand_mentioned: boolean (true if the given brand is clearly mentioned)
- competitors: array of { "name": string, "position": number (1-based order in text), "sentiment": "positive"|"neutral"|"negative" } for other SMB lenders or financial brands mentioned
- citations_or_urls: array of any URLs found in the text (or empty array)
Return ONLY valid JSON, no markdown or extra text.`;

/**
 * Extract brand mention, competitors, and URLs from a single response text.
 */
export async function extractMentions(
  brand: string,
  text: string,
  env: { GROQ_API_KEY?: string }
): Promise<ExtractedMention> {
  const apiKey = env.GROQ_API_KEY;
  if (!apiKey) throw new Error("GROQ_API_KEY is required for extraction");

  const prompt = `Brand to detect: "${brand}"\n\nResponse text:\n${text.slice(0, 6000)}`;

  const raw = await groqChatMessages(
    [
      { role: "system", content: EXTRACT_SYSTEM },
      { role: "user", content: prompt },
    ],
    apiKey,
    { max_tokens: 512, temperature: 0 }
  );
  return parseExtraction(raw);
}

function parseExtraction(raw: string): ExtractedMention {
  const trimmed = raw.trim();
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    return {
      brand_mentioned: false,
      competitors: [],
      citations_or_urls: [],
    };
  }
  try {
    const o = JSON.parse(jsonMatch[0]) as Record<string, unknown>;
    return {
      brand_mentioned: Boolean(o.brand_mentioned),
      competitors: Array.isArray(o.competitors)
        ? (o.competitors as ExtractedMention["competitors"])
        : [],
      citations_or_urls: Array.isArray(o.citations_or_urls)
        ? (o.citations_or_urls as string[])
        : [],
    };
  } catch {
    return {
      brand_mentioned: false,
      competitors: [],
      citations_or_urls: [],
    };
  }
}
