export interface Brand {
  id: string;
  name: string;
}

export interface QueryResult {
  query: string;
  system: "tavily" | "groq";
  text: string;
  urls: string[];
}

export interface ExtractedMention {
  brand_mentioned: boolean;
  competitors: Array<{ name: string; position?: number; sentiment?: string }>;
  citations_or_urls: string[];
}

export interface SoMReport {
  brand: string;
  som_score: number;
  total_combinations: number;
  brand_mention_count: number;
  competitor_counts: Record<string, number>;
  by_query: Array<{
    query: string;
    results: Array<{
      system: string;
      brand_mentioned: boolean;
      competitors: ExtractedMention["competitors"];
      text_snippet: string;
      urls: string[];
    }>;
  }>;
  competitor_analysis?: CompetitorAnalysis[];
  recommendations?: Recommendation[];
}

export interface CompetitorAnalysis {
  name: string;
  mention_count: number;
  why_ranking?: string;
  signals?: string[];
}

export interface Recommendation {
  type: string;
  title: string;
  content: string;
  priority: "high_impact_low_effort" | "medium_impact_high_effort" | "other";
}
