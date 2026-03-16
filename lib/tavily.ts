const TAVILY_BASE = "https://api.tavily.com";

export type TavilySearchDepth = "basic" | "advanced" | "fast" | "ultra-fast";

export interface TavilySearchParams {
  query: string;
  search_depth?: TavilySearchDepth;
  max_results?: number;
  include_raw_content?: boolean;
  topic?: "general" | "news" | "finance";
  include_domains?: string[];
  exclude_domains?: string[];
}

export interface TavilySearchResult {
  title: string;
  url: string;
  content: string;
  raw_content?: string;
  score?: number;
}

export interface TavilySearchResponse {
  results: TavilySearchResult[];
  query?: string;
  answer?: string;
  images?: unknown[];
}

export interface TavilyExtractParams {
  urls: string[];
  extract_depth?: "basic" | "advanced";
  format?: "markdown" | "text";
  query?: string;
}

export interface TavilyExtractResult {
  url: string;
  raw_content: string;
}

export interface TavilyExtractResponse {
  results: TavilyExtractResult[];
}

async function tavilyFetch<T>(
  endpoint: string,
  body: object,
  apiKey: string
): Promise<T> {
  const res = await fetch(`${TAVILY_BASE}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Tavily API error ${res.status}: ${errText}`);
  }

  return res.json() as Promise<T>;
}

/**
 * Tavily Search – web search optimized for AI agents.
 * Returns snippets and source URLs for evidence.
 */
export async function tavilySearch(
  params: TavilySearchParams,
  apiKey: string
): Promise<TavilySearchResponse> {
  return tavilyFetch<TavilySearchResponse>(
    "/search",
    {
      query: params.query,
      search_depth: params.search_depth ?? "basic",
      max_results: params.max_results ?? 10,
      include_raw_content: params.include_raw_content ?? false,
      topic: params.topic ?? "general",
      ...(params.include_domains?.length
        ? { include_domains: params.include_domains }
        : {}),
      ...(params.exclude_domains?.length
        ? { exclude_domains: params.exclude_domains }
        : {}),
    },
    apiKey
  );
}

/**
 * Tavily Extract – get raw page content from URLs.
 * Use for competitor page analysis and content inspection.
 */
export async function tavilyExtract(
  params: TavilyExtractParams,
  apiKey: string
): Promise<TavilyExtractResponse> {
  return tavilyFetch<TavilyExtractResponse>(
    "/extract",
    {
      urls: params.urls,
      extract_depth: params.extract_depth ?? "basic",
      format: params.format ?? "markdown",
      ...(params.query ? { query: params.query } : {}),
    },
    apiKey
  );
}
