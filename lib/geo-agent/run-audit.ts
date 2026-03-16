import { generateQueries } from "./queries";
import { extractMentions } from "./extract-mentions";
import { computeSoM, type CombinationResult } from "./som";
import { runImprove } from "./improve";
import { tavilySearch } from "@/lib/tavily";
import type { TavilySearchResponse } from "@/lib/tavily";
import { groqChat } from "@/lib/llm/groq";
import type { SoMReport } from "@/lib/types";

export interface RunAuditEnv {
  TAVILY_API_KEY?: string;
  GROQ_API_KEY?: string;
}

export type AuditSystem = "tavily" | "groq";

export interface AuditProgress {
  step: "queries" | "tavily" | "groq" | "extract" | "done" | "starting" | "running";
  message: string;
  queries?: string[];
  currentQuery?: string;
}

/**
 * Run GEO audit: generate queries, call selected systems (Tavily and/or Groq), extract and compute SoM.
 * promptCount: number of search prompts (1-15). Each prompt is sent to each selected system.
 * systems: which systems to query; default ["tavily", "groq"].
 */
export async function runAudit(
  brand: string,
  env: RunAuditEnv,
  onProgress?: (p: AuditProgress) => void,
  options?: { promptCount?: number; systems?: AuditSystem[] }
): Promise<SoMReport> {
  const promptCount = Math.min(15, Math.max(1, options?.promptCount ?? 10));
  const systems: AuditSystem[] =
    Array.isArray(options?.systems) && options.systems.length > 0
      ? [...new Set(options.systems.filter((s): s is AuditSystem => s === "tavily" || s === "groq"))]
      : ["tavily", "groq"];
  if (systems.length === 0) {
    throw new Error("At least one system (Tavily or Groq) must be selected.");
  }

  const useTavily = systems.includes("tavily");
  const useGroq = systems.includes("groq");

  onProgress?.({ step: "queries", message: "Generating high-intent queries…" });
  const queries = await generateQueries(brand, env, promptCount);
  if (queries.length < 1) {
    throw new Error(`Expected at least 1 query, got ${queries.length}. Check GROQ_API_KEY.`);
  }
  onProgress?.({ step: "queries", message: `Generated ${queries.length} queries`, queries });

  const combinationResults: CombinationResult[] = [];

  for (let i = 0; i < queries.length; i++) {
    const query = queries[i];
    onProgress?.({
      step: "tavily",
      message: `Querying ${systems.join(" + ")} for query ${i + 1}/${queries.length}: ${query.slice(0, 40)}…`,
      currentQuery: query,
    });

    const promises: Promise<TavilySearchResponse | string>[] = [];
    if (useTavily) {
      if (env.TAVILY_API_KEY) {
        promises.push(tavilySearch({ query, search_depth: "basic", max_results: 5 }, env.TAVILY_API_KEY));
      } else {
        promises.push(Promise.reject(new Error("TAVILY_API_KEY missing")));
      }
    }
    if (useGroq) {
      if (env.GROQ_API_KEY) {
        promises.push(groqChat(query, env.GROQ_API_KEY, { max_tokens: 256 }));
      } else {
        promises.push(Promise.reject(new Error("GROQ_API_KEY missing")));
      }
    }

    const results = await Promise.allSettled(promises);
    let tavilyRes: PromiseSettledResult<TavilySearchResponse> | null = null;
    let groqRes: PromiseSettledResult<string> | null = null;
    let idx = 0;
    if (useTavily) {
      tavilyRes = results[idx++] as PromiseSettledResult<TavilySearchResponse>;
    }
    if (useGroq) {
      groqRes = results[idx] as PromiseSettledResult<string>;
    }

    const tavilyText =
      tavilyRes?.status === "fulfilled"
        ? tavilyRes.value.results.map((r) => r.content).join("\n\n")
        : "";
    const tavilyUrls =
      tavilyRes?.status === "fulfilled"
        ? tavilyRes.value.results.map((r) => r.url)
        : [];

    if (tavilyRes?.status === "fulfilled" && tavilyText) {
      onProgress?.({ step: "extract", message: "Extracting mentions (Tavily)…", currentQuery: query });
      const extraction = await extractMentions(brand, tavilyText, env);
      combinationResults.push({
        query,
        system: "tavily",
        text: tavilyText,
        urls: tavilyUrls,
        extraction,
      });
    }

    if (groqRes?.status === "fulfilled") {
      onProgress?.({ step: "extract", message: "Extracting mentions (Groq)…", currentQuery: query });
      const extraction = await extractMentions(brand, groqRes.value, env);
      combinationResults.push({
        query,
        system: "groq",
        text: groqRes.value,
        urls: [],
        extraction,
      });
    }
  }

  onProgress?.({ step: "done", message: "Computing SoM…" });
  let report = computeSoM(brand, combinationResults);

  onProgress?.({ step: "done", message: "Analyzing competitors & recommendations…" });
  try {
    const { competitor_analysis, recommendations } = await runImprove(report, env);
    report = { ...report, competitor_analysis, recommendations };
  } catch {
    // continue without improvement phase if it fails
  }

  return report;
}
