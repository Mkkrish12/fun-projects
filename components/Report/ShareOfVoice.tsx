"use client";

import { BarChart2 } from "lucide-react";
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

export function ShareOfVoice({ report }: { report: SoMReport }) {
  const { brand, competitor_counts, brand_mention_count } = report;
  const totalMentions =
    brand_mention_count +
    Object.values(competitor_counts).reduce((a, b) => a + b, 0);
  const brandPct = totalMentions > 0 ? Math.round((brand_mention_count / totalMentions) * 100) : 0;

  const chartData = [
    { name: brand, count: brand_mention_count, isBrand: true },
    ...Object.entries(competitor_counts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 7)
      .map(([name, count]) => ({ name, count, isBrand: false })),
  ].sort((a, b) => b.count - a.count);

  const rank =
    chartData.findIndex((d) => d.name === brand) + 1 || 1;
  const totalBrands = chartData.length;

  return (
    <section
      id="share-of-voice"
      className="scroll-mt-24 rounded-2xl border-2 border-[#0EA5E9]/20 bg-white p-6 shadow-lg md:p-8"
      style={{ boxShadow: '0 4px 24px rgba(14, 165, 233, 0.08)' }}
    >
      <SectionHeader
        icon={BarChart2}
        title="Share of Voice"
        subtitle="Your share of brand mentions when AI lists lending options"
      />
      <div className="mt-8 grid gap-8 md:grid-cols-[1.5fr_1fr] md:gap-10">
        {/* 60% — horizontal bar chart */}
        <div className="min-h-[280px]">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 24, left: 0, bottom: 0 }}
            >
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="name"
                width={120}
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
              <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={28}>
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
              Share of Voice determines relative prominence. When AI lists options, being in the list is table stakes; position and share drive top-of-mind consideration.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Supporting data</p>
            <p className="mt-1 text-[#475569]">
              {report.brand} captures <strong className="text-[#0F172A]">{brandPct}%</strong> of total brand mentions in this set and ranks <strong className="text-[#0F172A]">#{rank}</strong> of {totalBrands} brands.
            </p>
          </div>
          <div className="rounded-lg border-l-4 border-[#0EA5E9] bg-[#F0F9FF] py-2 pl-3 pr-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Strategic implication</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">
              Move up the list by strengthening authority (Wikipedia, press, “best of” lists) and by being the clearest, most cited option for key intents.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
