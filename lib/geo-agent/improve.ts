import type {
  SoMReport,
  CompetitorAnalysis,
  Recommendation,
} from "@/lib/types";
import { tavilySearch } from "@/lib/tavily";
import { groqChatMessages } from "@/lib/llm/groq";

export interface ImproveEnv {
  TAVILY_API_KEY?: string;
  GROQ_API_KEY?: string;
}

const TOP_N = 4;

/**
 * Phase 4: Analyze why competitors rank, identify content gaps, generate recommendations.
 */
export async function runImprove(
  report: SoMReport,
  env: ImproveEnv
): Promise<{ competitor_analysis: CompetitorAnalysis[]; recommendations: Recommendation[] }> {
  const competitors = Object.entries(report.competitor_counts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, TOP_N)
    .map(([name, mention_count]) => ({ name, mention_count }));

  const competitor_analysis: CompetitorAnalysis[] = [];
  const tavilyKey = env.TAVILY_API_KEY;
  if (!tavilyKey) {
    return {
      competitor_analysis: competitors.map((c) => ({ ...c })),
      recommendations: [],
    };
  }

  for (const comp of competitors) {
    const signals: string[] = [];
    let why_ranking: string | undefined;

    try {
      const [wikiRes, companyRes] = await Promise.all([
        tavilySearch(
          { query: `${comp.name} Wikipedia`, max_results: 3, search_depth: "basic" },
          tavilyKey
        ),
        tavilySearch(
          { query: `${comp.name} company SMB lending`, max_results: 3, search_depth: "basic" },
          tavilyKey
        ),
      ]);

      const wikiSnippets = wikiRes.results.map((r) => r.content).join("\n");
      const companySnippets = companyRes.results.map((r) => r.content).join("\n");
      const urls = [
        ...wikiRes.results.map((r) => r.url),
        ...companyRes.results.map((r) => r.url),
      ].slice(0, 3);
      if (wikiSnippets.toLowerCase().includes("wikipedia")) signals.push("Wikipedia presence");
      if (companySnippets.length > 100) signals.push("Press/company coverage");

      const analysisPrompt = `Brand: ${report.brand}. Competitor: ${comp.name}.
Snippets about competitor:\n${wikiSnippets.slice(0, 800)}\n${companySnippets.slice(0, 800)}
In 1-2 sentences, why might this competitor appear in AI answers about SMB lending? List 2-3 signals (e.g. Wikipedia, domain authority, press). Be concise.`;
      if (env.GROQ_API_KEY) {
        why_ranking = await groqChatMessages(
          [
            {
              role: "system",
              content:
                "You are a GEO analyst. Answer briefly with why a competitor ranks in AI answers.",
            },
            { role: "user", content: analysisPrompt },
          ],
          env.GROQ_API_KEY,
          { max_tokens: 200 }
        );
      }
    } catch {
      // continue without analysis for this competitor
    }

    competitor_analysis.push({
      name: comp.name,
      mention_count: comp.mention_count,
      why_ranking: why_ranking?.trim(),
      signals: signals.length ? signals : undefined,
    });
  }

  const recommendations = await generateRecommendations(report, competitor_analysis, env);
  return { competitor_analysis, recommendations };
}

async function generateRecommendations(
  report: SoMReport,
  competitor_analysis: CompetitorAnalysis[],
  env: ImproveEnv
): Promise<Recommendation[]> {
  const compSummary = competitor_analysis
    .map((c) => `${c.name} (${c.mention_count} mentions): ${c.why_ranking || "—"}`)
    .join("\n");
  const prompt = `Brand: ${report.brand}. SoM: ${(report.som_score * 100).toFixed(0)}%.
Top competitors:\n${compSummary}

Generate 4 short recommendations as JSON array. Each: { "type": "wikipedia_draft"|"comparison_page"|"content_strategy"|"schema", "title": string, "content": string (2-4 bullets or 1 paragraph), "priority": "high_impact_low_effort"|"medium_impact_high_effort"|"other" }.
- wikipedia_draft: suggest a 2-sentence Wikipedia-style summary for the brand.
- comparison_page: outline for a "Brand vs competitors" page (sections/bullets).
- content_strategy: 3-4 GEO/SEO content bullets.
- schema: 2-3 structured data recommendations (e.g. Organization, Product).
Return ONLY the JSON array.`;

  let raw: string;
  if (env.GROQ_API_KEY) {
    raw = await groqChatMessages(
      [
        {
          role: "system",
          content: "You output only valid JSON arrays. No markdown or extra text.",
        },
        { role: "user", content: prompt },
      ],
      env.GROQ_API_KEY,
      { max_tokens: 1024, temperature: 0.4 }
    );
  } else {
    return [];
  }

  const match = raw.trim().match(/\[[\s\S]*\]/);
  if (!match) return [];
  try {
    const arr = JSON.parse(match[0]) as unknown[];
    if (!Array.isArray(arr)) return [];
    return arr.slice(0, 6).map((item: unknown) => {
      const o = item as Record<string, unknown>;
      return {
        type: String(o.type || "other"),
        title: String(o.title || ""),
        content: String(o.content || ""),
        priority: (o.priority as Recommendation["priority"]) || "other",
      };
    });
  } catch {
    return [];
  }
}
