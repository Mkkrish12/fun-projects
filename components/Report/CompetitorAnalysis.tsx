"use client";

import { BarChart3 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Cell,
} from "recharts";
import { SectionHeader } from "./SectionHeader";
import type { SoMReport } from "@/lib/types";

export function CompetitorAnalysis({ report }: { report: SoMReport }) {
  const analysis = report.competitor_analysis ?? [];
  const { brand, brand_mention_count } = report;

  const chartData = [
    { name: brand, count: brand_mention_count, isBrand: true },
    ...analysis.map((c) => ({ name: c.name, count: c.mention_count, isBrand: false })),
  ].sort((a, b) => b.count - a.count);

  if (chartData.length === 0) return null;

  return (
    <section
      id="competitor-landscape"
      className="scroll-mt-24 rounded-2xl border-2 border-[#0EA5E9]/20 bg-white p-6 shadow-lg md:p-8"
      style={{ boxShadow: '0 4px 24px rgba(14, 165, 233, 0.08)' }}
    >
      <SectionHeader
        icon={BarChart3}
        title="Competitor Landscape"
        subtitle="Why leaders dominate AI answers—and how to respond"
      />
      <div className="mt-8 grid gap-8 md:grid-cols-[1.5fr_1fr] md:gap-10">
        {/* 60% — landscape bars */}
        <div className="min-h-[260px]">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 24, left: 0, bottom: 0 }}
            >
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="name"
                width={100}
                tick={{ fontSize: 12, fill: "#64748B" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                content={({ payload }) =>
                  payload?.[0] ? (
                    <div className="rounded border border-[#0EA5E9]/30 bg-white px-3 py-2 text-sm shadow-lg">
                      <span className="font-semibold text-[#0F172A]">{payload[0].payload.name}</span>:{" "}
                      {payload[0].payload.count} mention
                      {payload[0].payload.count !== 1 ? "s" : ""}
                    </div>
                  ) : null
                }
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={24}>
                {chartData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.isBrand ? "#0EA5E9" : "#94A3B8"}
                    fillOpacity={entry.isBrand ? 1 : 0.65}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 40% — insight, data, implication */}
        <div className="flex flex-col justify-center space-y-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#0EA5E9]">Headline insight</p>
            <p className="mt-1 font-semibold text-[#0F172A]">
              Leaders win on frequency, rank, and third-party citations. They appear for more prompts, are cited from trusted sources (e.g., “best of” lists, press), and have stronger entity and content signals.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Supporting data</p>
            <p className="mt-1 text-[#475569]">
              Relative mention counts and inferred signals (below) show why competitors may outrank {brand} in AI responses.
            </p>
            <ul className="mt-4 space-y-4">
              {analysis.map((c) => (
                <li key={c.name} className="border-b border-[#E2E8F0] pb-4 last:border-0 last:pb-0">
                  <div className="font-semibold text-[#0F172A]">{c.name}</div>
                  <p className="text-sm text-[#64748B]">
                    {c.mention_count} mention{c.mention_count !== 1 ? "s" : ""}
                  </p>
                  {c.why_ranking && (
                    <p className="mt-1 text-sm leading-relaxed text-[#475569]">{c.why_ranking}</p>
                  )}
                  {c.signals && c.signals.length > 0 && (
                    <p className="mt-1 text-xs text-[#94A3B8]">
                      Signals: {c.signals.join(", ")}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border-l-4 border-[#0EA5E9] bg-[#F0F9FF] py-2 pl-3 pr-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Strategic implication</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">
              Match the playbook: publish authority content for key intents, pursue list and press citations, and strengthen entity recognition (schema, consistent positioning) so AI can reliably cite you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
