"use client";

import type { ReactNode } from "react";

const SECTIONS: { id: string; label: string }[] = [
  { id: "executive-summary", label: "Executive Summary" },
  { id: "ai-visibility-score", label: "AI Visibility Score" },
  { id: "share-of-voice", label: "Share of Voice" },
  { id: "prompt-coverage", label: "Prompt Coverage" },
  { id: "competitor-landscape", label: "Competitor Landscape" },
  { id: "citation-sources", label: "Citation Sources" },
  { id: "content-gap", label: "Content Gap" },
  { id: "geo-opportunities", label: "GEO Opportunities" },
  { id: "90-day-roadmap", label: "90-Day Roadmap" },
];

export function ReportLayout({ children }: { children: ReactNode }) {
  return (
    <div className="geo-report min-h-screen bg-[#E0F2FE] dark:bg-[#E0F2FE]">
      <nav
        aria-label="Report contents"
        className="sticky top-0 z-10 border-b border-[#0EA5E9]/30 bg-white/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/90 dark:border-[#0EA5E9]/30 dark:bg-white/95"
      >
        <div className="mx-auto max-w-6xl px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#64748B]">
            Report contents
          </p>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium">
            {SECTIONS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className="rounded text-[#1E3A5F] transition-colors hover:text-[#0EA5E9] focus:text-[#0EA5E9] focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] focus:ring-offset-2"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="space-y-16">{children}</div>
      </div>
    </div>
  );
}
