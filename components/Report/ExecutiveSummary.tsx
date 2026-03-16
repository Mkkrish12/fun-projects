"use client";

import { FileText } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { SoMReport } from "@/lib/types";

const SYSTEMS = "Groq and Tavily";

export function ExecutiveSummary({ report }: { report: SoMReport }) {
  const pct = Math.round(report.som_score * 100);
  const firstRec = report.recommendations?.[0];
  const totalMentions =
    report.brand_mention_count +
    Object.values(report.competitor_counts).reduce((a, b) => a + b, 0);
  const brandPct =
    totalMentions > 0
      ? Math.round((report.brand_mention_count / totalMentions) * 100)
      : 0;

  return (
    <section id="executive-summary" className="scroll-mt-24 rounded-2xl border-2 border-[#0EA5E9]/20 bg-white p-6 shadow-lg md:p-8" style={{ boxShadow: '0 4px 24px rgba(14, 165, 233, 0.08)' }}>
      <div className="grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-10">
        {/* Left 40% — insight, data, implication */}
        <div className="flex flex-col justify-center">
          <SectionHeader
            icon={FileText}
            title="Executive Summary"
            subtitle="Generative Engine Optimization (GEO) audit"
          />
          <div className="mt-6 space-y-5 text-base leading-relaxed">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#0EA5E9]">
                Headline insight
              </p>
              <p className="mt-1 font-semibold text-[#0F172A]">
                AI visibility is a leading indicator of discovery. How often {report.brand} appears in AI-generated answers directly affects whether you enter the consideration set as users shift to AI-first search.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">
                Supporting data
              </p>
              <ul className="mt-1 space-y-1 text-[#475569]">
                <li>• <strong className="text-[#0F172A]">{report.brand}</strong> was mentioned in <strong className="text-[#0F172A]">{report.brand_mention_count}</strong> of <strong className="text-[#0F172A]">{report.total_combinations}</strong> query×system combinations.</li>
                <li>• AI Visibility Score (Share of Model): <strong className="text-[#0F172A]">{pct}%</strong>.</li>
                <li>• Share of Voice among brands in this set: <strong className="text-[#0F172A]">{brandPct}%</strong>.</li>
              </ul>
            </div>
            <div className="rounded-lg border-l-4 border-[#0EA5E9] bg-[#F0F9FF] py-3 pl-4 pr-3">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">
                Strategic implication
              </p>
              <p className="mt-1 font-semibold text-[#0F172A]">
                Treat GEO as a growth lever: set a visibility target, invest in authority content and third-party citations, and re-audit quarterly to close the gap to category leaders.
              </p>
              {firstRec && (
                <p className="mt-2 text-sm text-[#64748B]">
                  Recommended first focus: <strong className="text-[#0F172A]">{firstRec.title}</strong>.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right 60% — hero metric */}
        <div className="flex items-center justify-center md:justify-end">
          <div className="flex flex-col items-center rounded-2xl bg-gradient-to-br from-[#E0F2FE] to-[#F0F9FF] px-12 py-14 ring-2 ring-[#0EA5E9]/30">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">
              AI Visibility Score
            </p>
            <p className="mt-3 text-5xl font-bold tabular-nums text-[#0EA5E9] md:text-6xl">
              {pct}%
            </p>
            <p className="mt-2 text-sm font-medium text-[#64748B]">
              Share of Model (SoM)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
