"use client";

import { Fragment, useState } from "react";
import { Target, ChevronDown, ChevronUp, Check, Minus } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { SoMReport } from "@/lib/types";

const SYSTEM_LABELS: Record<string, string> = {
  tavily: "Tavily",
  groq: "Groq",
};

export function Evidence({ report }: { report: SoMReport }) {
  const [openQuery, setOpenQuery] = useState<string | null>(null);
  const systems = Array.from(
    new Set(report.by_query.flatMap((q) => q.results.map((r) => r.system)))
  ).sort();
  const displaySystems = systems.map((s) => ({ key: s, label: SYSTEM_LABELS[s] ?? s }));

  const mentionedByQuery = report.by_query.map((row) => {
    const mentioned = row.results.filter((r) => r.brand_mentioned).length;
    const total = row.results.length;
    return { query: row.query, mentioned, total, pct: total ? Math.round((mentioned / total) * 100) : 0 };
  });
  const strongQueries = mentionedByQuery.filter((q) => q.pct >= 50).map((q) => q.query);
  const weakQueries = mentionedByQuery.filter((q) => q.pct < 50 && q.pct > 0).map((q) => q.query);
  const gapSummary =
    strongQueries.length > 0
      ? `Strong coverage on prompts like "${strongQueries[0].slice(0, 40)}…".`
      : "Limited visibility across prompts.";
  const gapSummary2 =
    weakQueries.length > 0
      ? `Partial visibility on ${weakQueries.length} prompt(s); opportunity to improve.`
      : "";

  return (
    <section
      id="prompt-coverage"
      className="scroll-mt-24 rounded-2xl border-2 border-[#0EA5E9]/20 bg-white p-6 shadow-lg md:p-8"
      style={{ boxShadow: '0 4px 24px rgba(14, 165, 233, 0.08)' }}
    >
      <SectionHeader
        icon={Target}
        title="Prompt Coverage"
        subtitle="Which intents drive discovery—and where you are absent"
      />
      <div className="mt-8 grid gap-8 md:grid-cols-[1.5fr_1fr] md:gap-10">
        {/* 60% — matrix + accordion */}
        <div className="overflow-hidden rounded-lg border-2 border-[#0EA5E9]/20">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[400px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F0F9FF]">
                  <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Query
                  </th>
                  {displaySystems.map((s) => (
                    <th
                      key={s.key}
                      className="px-2 py-2 text-center text-xs font-semibold uppercase tracking-wider text-[#64748B]"
                    >
                      {s.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {report.by_query.map((row) => (
                  <Fragment key={row.query}>
                    <tr className="border-b border-[#E2E8F0] last:border-b-0">
                      <td className="px-3 py-2">
                        <button
                          type="button"
                          className="flex w-full items-center gap-1 text-left font-semibold text-[#0F172A] hover:text-[#0EA5E9]"
                          onClick={() =>
                            setOpenQuery(openQuery === row.query ? null : row.query)
                          }
                        >
                          <span className="max-w-[180px] truncate">{row.query}</span>
                          {openQuery === row.query ? (
                            <ChevronUp className="h-4 w-4 shrink-0" />
                          ) : (
                            <ChevronDown className="h-4 w-4 shrink-0" />
                          )}
                        </button>
                      </td>
                      {displaySystems.map((s) => {
                        const r = row.results.find((x) => x.system === s.key);
                        const mentioned = r?.brand_mentioned ?? false;
                        return (
                          <td
                            key={s.key}
                            className={`px-2 py-2 text-center ${
                              mentioned
                                ? "bg-[#0EA5E9]/15 text-[#0EA5E9]"
                                : "bg-[#F1F5F9] text-[#94A3B8]"
                            }`}
                          >
                            {r ? (
                              mentioned ? (
                                <Check className="mx-auto h-4 w-4" aria-label="Mentioned" />
                              ) : (
                                <Minus className="mx-auto h-4 w-4" aria-label="Not mentioned" />
                              )
                            ) : (
                              <span className="text-[#94A3B8]">—</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                    {openQuery === row.query && (
                      <tr className="bg-[#F0F9FF]/50">
                        <td colSpan={displaySystems.length + 1} className="px-3 py-4">
                          <div className="space-y-3">
                            {row.results.map((r) => (
                              <div
                                key={r.system}
                                className="rounded-lg border border-[#0EA5E9]/20 bg-white p-3 text-sm"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-[#0F172A]">
                                    {SYSTEM_LABELS[r.system] ?? r.system}
                                  </span>
                                  {r.brand_mentioned && (
                                    <span className="rounded bg-[#0EA5E9]/20 px-1.5 py-0.5 text-xs font-semibold text-[#0EA5E9]">
                                      Brand mentioned
                                    </span>
                                  )}
                                </div>
                                <p className="mt-1 line-clamp-3 text-[#64748B]">{r.text_snippet}</p>
                                {r.urls.length > 0 && (
                                  <ul className="mt-2 space-y-1">
                                    {r.urls.slice(0, 5).map((url) => (
                                      <li key={url}>
                                        <a
                                          href={url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="break-all text-xs text-[#0EA5E9] hover:underline"
                                        >
                                          {url}
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 40% — insight, data, implication */}
        <div className="flex flex-col justify-center space-y-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#0EA5E9]">Headline insight</p>
            <p className="mt-1 font-semibold text-[#0F172A]">
              Prompt coverage reveals which query types surface your brand and which do not. Gaps are missed discovery moments—each represents a content and signal opportunity.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Supporting data</p>
            <p className="mt-1 text-[#475569]">{gapSummary}</p>
            {gapSummary2 && <p className="mt-1 text-[#475569]">{gapSummary2}</p>}
            <p className="mt-2 text-sm text-[#64748B]">Expand a row to see response snippets and citation URLs.</p>
          </div>
          <div className="rounded-lg border-l-4 border-[#0EA5E9] bg-[#F0F9FF] py-2 pl-3 pr-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Strategic implication</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">
              Prioritize gap prompts by commercial value. Create or strengthen one clear, FAQ-rich page per intent and earn citations so models can surface you for those queries.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
