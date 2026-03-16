"use client";

import { Gauge } from "lucide-react";
import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from "recharts";
import { SectionHeader } from "./SectionHeader";
import type { SoMReport } from "@/lib/types";

const GAUGE_SIZE = 220;
const SYSTEMS = "Groq and Tavily";

export function SoMScore({ report }: { report: SoMReport }) {
  const pct = Math.round(report.som_score * 100);
  const data = [{ name: "Score", value: pct, fill: "#0EA5E9" }];

  return (
    <section
      id="ai-visibility-score"
      className="scroll-mt-24 rounded-2xl border-2 border-[#0EA5E9]/20 bg-white p-6 shadow-lg md:p-8"
      style={{ boxShadow: '0 4px 24px rgba(14, 165, 233, 0.08)' }}
    >
      <SectionHeader
        icon={Gauge}
        title="AI Visibility Score"
        subtitle="Share of Model — how often you enter the consideration set"
      />
      <div className="mt-8 grid gap-8 md:grid-cols-[1.5fr_1fr] md:gap-10">
        {/* 60% — gauge */}
        <div className="flex items-center justify-center">
          <div className="relative" style={{ width: GAUGE_SIZE, height: GAUGE_SIZE }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                innerRadius="70%"
                outerRadius="100%"
                data={data}
                startAngle={180}
                endAngle={0}
                barCategoryGap={0}
              >
                <RadialBar
                  dataKey="value"
                  cornerRadius={8}
                  background={{ fill: "#94A3B8", fillOpacity: 0.2 }}
                  max={100}
                />
                <Tooltip
                  content={({ payload }) =>
                    payload?.[0] ? (
                      <span className="rounded bg-[#0F172A] px-2 py-1 text-sm text-white">
                        {payload[0].payload.value}%
                      </span>
                    ) : null
                  }
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div
              className="absolute inset-0 flex flex-col items-center justify-center"
              aria-hidden
            >
              <span className="text-4xl font-bold tabular-nums text-[#0EA5E9] md:text-5xl">
                {pct}%
              </span>
              <span className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                AI Visibility
              </span>
            </div>
          </div>
        </div>

        {/* 40% — insight, data, implication */}
        <div className="flex flex-col justify-center space-y-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#0EA5E9]">Headline insight</p>
            <p className="mt-1 font-semibold text-[#0F172A]">
              The AI Visibility Score quantifies how often your brand is cited when AI systems answer high-intent lending questions. Higher scores mean more discovery and consideration.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Supporting data</p>
            <p className="mt-1 text-[#475569]">
              {report.brand} was mentioned in <strong className="text-[#0F172A]">{report.brand_mention_count}</strong> of <strong className="text-[#0F172A]">{report.total_combinations}</strong> query×system combinations tested ({SYSTEMS}).
            </p>
          </div>
          <div className="rounded-lg border-l-4 border-[#0EA5E9] bg-[#F0F9FF] py-2 pl-3 pr-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Strategic implication</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">
              Set a target (e.g., +10–15 points in 12 months). Tie content, PR, and technical GEO to closing the gap to category leaders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
