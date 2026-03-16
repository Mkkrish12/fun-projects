"use client";

import { Lightbulb } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { SoMReport } from "@/lib/types";

const PRIORITY_CONFIG = {
  high_impact_low_effort: {
    label: "High impact",
    className: "bg-[#0EA5E9]/20 text-[#0EA5E9]",
  },
  medium_impact_high_effort: {
    label: "Medium impact",
    className: "bg-[#94A3B8]/25 text-[#64748B]",
  },
  other: {
    label: "Other",
    className: "bg-[#F1F5F9] text-[#64748B]",
  },
} as const;

export function Recommendations({ report }: { report: SoMReport }) {
  const recs = report.recommendations ?? [];
  if (recs.length === 0) return null;

  const byPriority = (p: string) => {
    if (p === "high_impact_low_effort") return 0;
    if (p === "medium_impact_high_effort") return 1;
    return 2;
  };
  const sorted = [...recs].sort(
    (a, b) => byPriority(a.priority) - byPriority(b.priority)
  );

  const highCount = sorted.filter((r) => r.priority === "high_impact_low_effort").length;
  const mediumCount = sorted.filter((r) => r.priority === "medium_impact_high_effort").length;

  return (
    <section
      id="geo-opportunities"
      className="scroll-mt-24 rounded-2xl border-2 border-[#0EA5E9]/20 bg-white p-6 shadow-lg md:p-8"
      style={{ boxShadow: '0 4px 24px rgba(14, 165, 233, 0.08)' }}
    >
      <SectionHeader
        icon={Lightbulb}
        title="GEO Opportunities"
        subtitle="Prioritized actions to turn audit findings into results"
      />
      <div className="mt-8 grid gap-8 md:grid-cols-[1.5fr_1fr] md:gap-10">
        {/* 60% — opportunity cards */}
        <div className="space-y-4">
          {sorted.map((r, i) => {
            const config = PRIORITY_CONFIG[r.priority] ?? PRIORITY_CONFIG.other;
            return (
              <div
                key={i}
                className="rounded-xl border-2 border-[#0EA5E9]/15 bg-[#F0F9FF]/60 p-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-[#0F172A]">{r.title}</h3>
                  <span
                    className={`rounded px-2 py-0.5 text-xs font-semibold ${config.className}`}
                  >
                    {config.label}
                  </span>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#64748B]">
                  {r.content}
                </p>
              </div>
            );
          })}
        </div>

        {/* 40% — insight, data, implication */}
        <div className="flex flex-col justify-center space-y-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#0EA5E9]">Headline insight</p>
            <p className="mt-1 font-semibold text-[#0F172A]">
              Prioritized GEO actions convert audit findings into an executable plan. Quick wins build momentum; strategic bets drive sustained visibility gains.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Supporting data</p>
            <ul className="mt-1 space-y-1 text-sm text-[#475569]">
              {highCount > 0 && (
                <li><strong className="text-[#0F172A]">{highCount}</strong> high-impact, quick-win action{highCount !== 1 ? "s" : ""}</li>
              )}
              {mediumCount > 0 && (
                <li><strong className="text-[#0F172A]">{mediumCount}</strong> medium-impact, strategic bet{mediumCount !== 1 ? "s" : ""}</li>
              )}
            </ul>
          </div>
          <div className="rounded-lg border-l-4 border-[#0EA5E9] bg-[#F0F9FF] py-2 pl-3 pr-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Strategic implication</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">
              Execute high-impact items first for fast gains; then commit to medium-impact initiatives and re-audit in 90 days to measure progress and refine.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
