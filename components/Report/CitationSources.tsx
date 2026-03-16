"use client";

import { Globe } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { SectionHeader } from "./SectionHeader";
import type { SoMReport } from "@/lib/types";

function extractDomain(url: string): string {
  try {
    const hostname = new URL(url).hostname.replace(/^www\./, "");
    return hostname;
  } catch {
    return url.slice(0, 40);
  }
}

export function CitationSources({ report }: { report: SoMReport }) {
  const urlCountBySystem: Record<string, number> = {};
  const domainCount: Record<string, number> = {};
  const seenUrls = new Set<string>();

  for (const row of report.by_query) {
    for (const r of row.results) {
      urlCountBySystem[r.system] = (urlCountBySystem[r.system] ?? 0) + r.urls.length;
      for (const url of r.urls) {
        if (seenUrls.has(url)) continue;
        seenUrls.add(url);
        const domain = extractDomain(url);
        domainCount[domain] = (domainCount[domain] ?? 0) + 1;
      }
    }
  }

  const systemLabels: Record<string, string> = {
    tavily: "Tavily",
    groq: "Groq",
  };

  const chartData = Object.entries(urlCountBySystem).map(([system, count]) => ({
    name: systemLabels[system] ?? system,
    count,
  }));

  const topDomains = Object.entries(domainCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10);

  const totalCitations = Object.values(urlCountBySystem).reduce((a, b) => a + b, 0);

  return (
    <section
      id="citation-sources"
      className="scroll-mt-24 rounded-2xl border-2 border-[#0EA5E9]/20 bg-white p-6 shadow-lg md:p-8"
      style={{ boxShadow: '0 4px 24px rgba(14, 165, 233, 0.08)' }}
    >
      <SectionHeader
        icon={Globe}
        title="Citation Sources"
        subtitle="Where AI pulls answers from—and why it matters for trust"
      />
      <div className="mt-8 grid gap-8 md:grid-cols-[1.5fr_1fr] md:gap-10">
        {/* 60% — chart or table */}
        <div className="min-h-[240px]">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: "#64748B" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "#64748B" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  content={({ payload }) =>
                    payload?.[0] ? (
                      <div className="rounded border border-[#0EA5E9]/30 bg-white px-3 py-2 text-sm shadow-lg">
                        {payload[0].payload.name}: {payload[0].payload.count} citation
                        {payload[0].payload.count !== 1 ? "s" : ""}
                      </div>
                    ) : null
                  }
                />
                <Bar dataKey="count" fill="#0EA5E9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-[200px] items-center justify-center rounded-lg border-2 border-[#0EA5E9]/20 bg-[#F0F9FF] text-[#64748B]">
              No citation data in this report.
            </div>
          )}
        </div>

        {/* 40% — insight, data, implication */}
        <div className="flex flex-col justify-center space-y-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#0EA5E9]">Headline insight</p>
            <p className="mt-1 font-semibold text-[#0F172A]">
              Citation mix signals trust. When AI cites Wikipedia, press, or “best of” lists alongside your domain, it reinforces rank and credibility. Company-only citations suggest weaker external authority.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Supporting data</p>
            <p className="mt-1 text-[#475569]">
              <strong className="text-[#0F172A]">{totalCitations}</strong> total citations in this audit. Top domains cited (below) indicate which sources AI systems rely on.
            </p>
            {topDomains.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">Top domains cited</p>
                <ul className="mt-2 space-y-1 text-sm text-[#475569]">
                  {topDomains.map(([domain, count]) => (
                    <li key={domain}>
                      <span className="font-semibold text-[#0F172A]">{domain}</span> ({count})
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="rounded-lg border-l-4 border-[#0EA5E9] bg-[#F0F9FF] py-2 pl-3 pr-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#64748B]">Strategic implication</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">
              Invest in sources that get cited: Wikipedia (if eligible), press coverage, and inclusion in “best SMB lenders” and industry lists. Citation quality reinforces both visibility and rank.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
