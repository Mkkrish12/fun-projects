"use client";

import { ClipboardList } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { SoMReport } from "@/lib/types";

export function ContentGapAnalysis({ report }: { report: SoMReport }) {
  const gaps = report.by_query
    .map((row) => {
      const mentioned = row.results.filter((r) => r.brand_mentioned).length;
      const total = row.results.length;
      const missing = row.results.filter((r) => !r.brand_mentioned).map((r) => r.system);
      return {
        query: row.query,
        mentioned,
        total,
        missing,
        isFullGap: mentioned === 0,
      };
    })
    .filter((g) => g.missing.length > 0)
    .sort((a, b) => a.missing.length - b.missing.length)
    .reverse();

  const fullGaps = gaps.filter((g) => g.isFullGap);
  const partialGaps = gaps.filter((g) => !g.isFullGap);
  const systemLabels: Record<string, string> = {
    tavily: "Tavily",
    groq: "Groq",
  };

  if (gaps.length === 0) {
    return (
      <section
        id="content-gap"
        className="scroll-mt-24 rounded-2xl border-2 border-[#0EA5E9]/20 bg-white p-6 shadow-lg md:p-8"
        style={{ boxShadow: '0 4px 24px rgba(14, 165, 233, 0.08)' }}
      >
        <SectionHeader
          icon={ClipboardList}
          title="Content Gap Analysis"
          subtitle="Queries and systems where your brand is missing"
        />
        <div className="mt-8 rounded-lg border-2 border-[#0EA5E9]/20 bg-[#F0F9FF] p-6 text-center text-[#475569]">
          <p className="font-semibold text-[#0F172A]">No gaps identified.</p>
          <p className="mt-1 text-sm">Your brand was mentioned in at least one system for every query tested. Focus on improving rank and citation quality to expand visibility further.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="content-gap"
      className="scroll-mt-24 rounded-2xl border-2 border-[#0EA5E9]/20 bg-white p-6 shadow-lg md:p-8"
      style={{ boxShadow: '0 4px 24px rgba(14, 165, 233, 0.08)' }}
    >
      <SectionHeader
        icon={ClipboardList}
        title="Content Gap Analysis"
        subtitle="Queries where you are absent—prioritized roadmap for GEO"
      />
      <div className="mt-8 grid gap-8 md:grid-cols-[1.5fr_1fr] md:gap-10">
        {/* 60% — gap table */}
        <div className="overflow-hidden rounded-lg border-2 border-[#0EA5E9]/20">
          <div className="max-h-[360px] overflow-y-auto">
            <table className="w-full border-collapse text-sm">
              <thead className="sticky top-0 bg-[#F0F9FF]">
                <tr className="border-b border-[#E2E8F0]">
                  <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Query
                  </th>
                  <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Missing in
                  </th>
                </tr>
              </thead>
              <tbody>
                {gaps.slice(0, 20).map((g) => (
                  <tr
                    key={g.query}
                    className="border-b border-[#E2E8F0] last:border-0"
                  >
                    <td className="px-3 py-2 font-semibold text-[#0F172A]">
                      {g.query.length > 50 ? `${g.query.slice(0, 50)}…` : g.query}
                    </td>
                    <td className="px-3 py-2 text-[#64748B]">
                      {g.missing.map((s) => systemLabels[s] ?? s).join(", ")}
                    </td>
                  </tr>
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
              Content gaps are missed discovery moments. Each gap is a prompt where users are searching but your brand does not appear—and represents a direct roadmap item for content and signals.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Supporting data</p>
            <p className="mt-1 text-2xl font-semibold text-[#0F172A]">
              {gaps.length} opportunity {gaps.length === 1 ? "query" : "queries"}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-[#475569]">
              {fullGaps.length > 0 && (
                <li>
                  <strong className="text-[#0F172A]">{fullGaps.length}</strong> query
                  {fullGaps.length !== 1 ? "s" : ""} with no brand mention in any system
                </li>
              )}
              {partialGaps.length > 0 && (
                <li>
                  <strong className="text-[#0F172A]">{partialGaps.length}</strong> query
                  {partialGaps.length !== 1 ? "s" : ""} with partial visibility (improve in missing systems)
                </li>
              )}
            </ul>
          </div>
          <div className="rounded-lg border-l-4 border-[#0EA5E9] bg-[#F0F9FF] py-2 pl-3 pr-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Strategic implication</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">
              Assign ownership (content, SEO/GEO, PR) for each gap. Create or strengthen one target page per high-value intent and earn citations until you appear for those prompts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
