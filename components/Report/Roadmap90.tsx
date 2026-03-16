"use client";

import { Calendar } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { SoMReport } from "@/lib/types";

function buildPhases(report: SoMReport) {
  const recs = report.recommendations ?? [];
  const high = recs.filter((r) => r.priority === "high_impact_low_effort").slice(0, 3);
  const medium = recs.filter((r) => r.priority === "medium_impact_high_effort").slice(0, 3);
  const other = recs.filter((r) => r.priority === "other").slice(0, 2);

  return [
    {
      title: "Month 1: Foundation",
      summary: "Baseline audit, entity clarity, schema, and 2–3 authority category pages. Quick wins to improve visibility and prompt coverage.",
      initiatives: high.length > 0 ? high.map((r) => r.title) : ["Audit and fix key landing pages", "Add structured data (Organization, FAQ)", "Publish 2–3 core category pages with FAQ"],
    },
    {
      title: "Month 2: Authority building",
      summary: "Content for gap prompts, list and press citations, topic and use-case pages. Strengthen third-party presence and citation mix.",
      initiatives: medium.length > 0 ? medium.map((r) => r.title) : ["Create content for gap queries", "Pursue “best of” list and press mentions", "Publish topic and use-case authority pages"],
    },
    {
      title: "Month 3: AI visibility expansion",
      summary: "Re-run GEO audit, improve rank on “mentioned but low” prompts, set Q2 targets. Scale what works and refine.",
      initiatives: other.length > 0 ? other.map((r) => r.title) : ["Re-run GEO audit vs. baseline", "Improve rank on key prompts", "Set next-quarter visibility targets"],
    },
  ];
}

export function Roadmap90({ report }: { report: SoMReport }) {
  const phases = buildPhases(report);
  const targetPct = Math.min(100, Math.round(report.som_score * 100) + 15);

  return (
    <section
      id="90-day-roadmap"
      className="scroll-mt-24 rounded-2xl border-2 border-[#0EA5E9]/20 bg-white p-6 shadow-lg md:p-8"
      style={{ boxShadow: '0 4px 24px rgba(14, 165, 233, 0.08)' }}
    >
      <SectionHeader
        icon={Calendar}
        title="90-Day GEO Roadmap"
        subtitle="Phased plan: foundation → authority → expansion"
      />
      <div className="mt-8 grid gap-8 md:grid-cols-[1.5fr_1fr] md:gap-10">
        {/* 60% — timeline */}
        <div className="relative">
          <div className="space-y-0">
            {phases.map((phase, i) => (
              <div key={phase.title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#0EA5E9] bg-[#E0F2FE] text-sm font-semibold text-[#0EA5E9]">
                    {i + 1}
                  </div>
                  {i < phases.length - 1 && (
                    <div className="mt-1 h-full w-0.5 flex-1 bg-[#0EA5E9]/30" aria-hidden />
                  )}
                </div>
                <div className="flex-1 pb-10">
                  <h3 className="text-lg font-semibold text-[#0F172A]">
                    {phase.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#64748B]">{phase.summary}</p>
                  <ul className="mt-3 space-y-1.5">
                    {phase.initiatives.map((init) => (
                      <li key={init} className="flex items-start gap-2 text-sm text-[#64748B]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0EA5E9]" />
                        {init}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 40% — insight, data, implication */}
        <div className="flex flex-col justify-center space-y-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#0EA5E9]">Headline insight</p>
            <p className="mt-1 font-semibold text-[#0F172A]">
              A 90-day phased plan balances quick wins (foundation, schema, first content) with authority building (citations, topic pages) and measurement. Re-auditing at day 90 turns progress into a repeatable discipline.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Supporting data</p>
            <p className="mt-1 text-[#475569]">
              Phases are derived from your prioritized recommendations. Target below is a stretch goal based on your current baseline.
            </p>
            <div className="mt-6 rounded-xl border-2 border-[#0EA5E9]/30 bg-gradient-to-br from-[#E0F2FE] to-[#F0F9FF] px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">Target</p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-[#0EA5E9]">
                {targetPct}% SoM by day 90
              </p>
              <p className="mt-1 text-sm text-[#64748B]">
                Stretch goal based on current baseline
              </p>
            </div>
          </div>
          <div className="rounded-lg border-l-4 border-[#0EA5E9] bg-[#F0F9FF] py-2 pl-3 pr-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Strategic implication</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">
              Assign owners to each phase. Re-run this audit at day 90; compare Visibility Score, Share of Voice, and prompt coverage. Set next-quarter targets and iterate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
