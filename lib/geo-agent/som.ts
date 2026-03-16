import type { SoMReport } from "@/lib/types";
import type { ExtractedMention } from "@/lib/types";

export interface CombinationResult {
  query: string;
  system: string;
  text: string;
  urls: string[];
  extraction: ExtractedMention;
}

/**
 * Aggregate combination results into SoM score and competitor counts.
 */
export function computeSoM(
  brand: string,
  results: CombinationResult[]
): SoMReport {
  const brand_mention_count = results.filter((r) => r.extraction.brand_mentioned).length;
  const total_combinations = results.length;
  const som_score = total_combinations > 0 ? brand_mention_count / total_combinations : 0;

  const competitor_counts: Record<string, number> = {};
  for (const r of results) {
    for (const c of r.extraction.competitors) {
      const name = (c.name || "").trim();
      if (name) competitor_counts[name] = (competitor_counts[name] ?? 0) + 1;
    }
  }

  const by_query = new Map<string, SoMReport["by_query"][0]>();
  for (const r of results) {
    let row = by_query.get(r.query);
    if (!row) {
      row = { query: r.query, results: [] };
      by_query.set(r.query, row);
    }
    row.results.push({
      system: r.system,
      brand_mentioned: r.extraction.brand_mentioned,
      competitors: r.extraction.competitors,
      text_snippet: r.text.slice(0, 500),
      urls: r.urls,
    });
  }

  return {
    brand,
    som_score,
    total_combinations,
    brand_mention_count,
    competitor_counts,
    by_query: Array.from(by_query.values()),
  };
}
