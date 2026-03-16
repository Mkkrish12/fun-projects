"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrandPicker } from "@/components/BrandPicker";
import { AuditProgressDisplay } from "@/components/AuditProgress";
import {
  ReportLayout,
  ExecutiveSummary,
  SoMScore,
  ShareOfVoice,
  Evidence,
  CompetitorAnalysis,
  CitationSources,
  ContentGapAnalysis,
  Recommendations,
  Roadmap90,
} from "@/components/Report";
import type { SoMReport } from "@/lib/types";
import type { AuditProgress } from "@/lib/geo-agent/run-audit";

import type { AuditSystem } from "@/lib/geo-agent/run-audit";

export default function AuditPage() {
  const [brand, setBrand] = useState("");
  const [promptCount, setPromptCount] = useState(5);
  const [systems, setSystems] = useState<AuditSystem[]>(["tavily", "groq"]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<SoMReport | null>(null);
  const [progress, setProgress] = useState<AuditProgress | null>(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const runAudit = async () => {
    const b = brand.trim();
    if (!b || b === "__other__") {
      setError("Please select or enter a brand.");
      return;
    }
    const selectedSystems = systems.filter((s) => s === "tavily" || s === "groq");
    if (selectedSystems.length === 0) {
      setError("Please select at least one search system (Tavily or Groq).");
      return;
    }
    setError(null);
    setReport(null);
    setProgress({ step: "starting", message: "Starting GEO audit…" });
    setLoading(true);
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brand: b, stream: true, promptCount, systems: selectedSystems }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || `Error ${res.status}`);
        setProgress(null);
        setLoading(false);
        return;
      }
      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n\n");
          buffer = lines.pop() ?? "";
          for (const block of lines) {
            const eventMatch = block.match(/^event: (\w+)/m);
            const dataMatch = block.match(/^data: (.+)/m);
            const event = eventMatch?.[1];
            const dataStr = dataMatch?.[1];
            if (event && dataStr) {
              try {
                const data = JSON.parse(dataStr);
                if (event === "progress") {
                  setProgress({
                    step: data.step ?? "running",
                    message: data.message ?? "Running…",
                    queries: data.queries,
                    currentQuery: data.currentQuery,
                  } as AuditProgress);
                } else if (event === "report") {
                  setReport(data as SoMReport);
                  setProgress({ step: "done", message: "Audit complete." });
                } else if (event === "error") {
                  setError(data.error ?? "Unknown error");
                  setProgress(null);
                }
              } catch {
                // skip parse errors
              }
            }
          }
        }
      } else {
        const data = await res.json();
        setReport(data as SoMReport);
        setProgress({ step: "done", message: "Audit complete." });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed");
      setProgress(null);
    } finally {
      setLoading(false);
    }
  };

  const downloadReportPdf = async () => {
    const el = reportRef.current;
    if (!el || !report) return;
    setPdfLoading(true);
    try {
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);
      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#E0F2FE",
      });
      const imgData = canvas.toDataURL("image/png", 1.0);
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = pdf.internal.pageSize.getHeight();
      const ratio = canvas.width / canvas.height;
      const imgH = pdfW / ratio;
      let heightLeft = imgH;
      let position = 0;
      pdf.addImage(imgData, "PNG", 0, position, pdfW, imgH);
      heightLeft -= pdfH;
      while (heightLeft > 0) {
        position = heightLeft - imgH;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pdfW, imgH);
        heightLeft -= pdfH;
      }
      const safeName = report.brand.replace(/[^a-z0-9]/gi, "-").slice(0, 40);
      pdf.save(`GEO-Report-${safeName}.pdf`);
    } catch (e) {
      console.error("PDF export failed:", e);
    } finally {
      setPdfLoading(false);
    }
  };

  return (
    <>
      <main className="container mx-auto max-w-4xl px-4 py-8">
        <Link
          href="/"
          className="text-sm text-geo-grey hover:text-geo-primary"
        >
          ← Back to home
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-geo-dark dark:text-white">
          GEO Audit
        </h1>
        <p className="mt-1 text-geo-grey">
          Measure Share of Model for a brand in SMB lending (USA). Live data only.
        </p>

        <Card className="mt-8 border-geo-border dark:border-geo-border">
          <CardHeader>
            <CardTitle className="text-geo-dark dark:text-white">Run audit</CardTitle>
          </CardHeader>
          <CardContent>
            <BrandPicker value={brand} onChange={setBrand} />

            <div className="mt-6">
              <p className="text-sm font-medium text-geo-dark dark:text-white">
                Search systems
              </p>
              <p className="mt-0.5 text-xs text-geo-grey">
                Run each prompt on the selected systems. At least one required.
              </p>
              <div className="mt-2 flex flex-wrap gap-1 rounded-lg border border-geo-border bg-muted/30 p-1 dark:border-geo-border">
                {(["tavily", "groq"] as const).map((sys) => {
                  const isSelected = systems.includes(sys);
                  const label = sys === "tavily" ? "Tavily" : "Groq";
                  return (
                    <button
                      key={sys}
                      type="button"
                      onClick={() => {
                        if (isSelected && systems.length <= 1) return;
                        setSystems((prev) =>
                          isSelected ? prev.filter((s) => s !== sys) : [...prev, sys]
                        );
                      }}
                      className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                        isSelected
                          ? "bg-geo-primary text-white dark:bg-geo-primary dark:text-geo-dark"
                          : "text-geo-grey hover:bg-geo-primary/10 hover:text-geo-dark dark:hover:text-white"
                      } ${isSelected && systems.length <= 1 ? "cursor-default" : ""}`}
                      title={isSelected && systems.length <= 1 ? "Keep at least one system selected" : undefined}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-medium text-geo-dark dark:text-white">
                Number of prompts
              </p>
              <p className="mt-0.5 text-xs text-geo-grey">
                Each prompt is run on every selected system above. Slide from 1 to 15.
              </p>
              <div className="mt-3 flex items-center gap-4">
                <input
                  type="range"
                  min={1}
                  max={15}
                  value={promptCount}
                  onChange={(e) => setPromptCount(Number(e.target.value))}
                  className="h-2 w-40 flex-1 max-w-xs cursor-pointer appearance-none rounded-lg bg-geo-border accent-geo-primary dark:bg-geo-border"
                  aria-label="Number of prompts"
                />
                <span className="min-w-[2rem] text-right text-sm font-semibold tabular-nums text-geo-dark dark:text-white">
                  {promptCount}
                </span>
              </div>
            </div>

            <Button
              className="mt-4 bg-geo-primary text-white hover:bg-geo-primary/90 dark:bg-geo-primary dark:text-geo-dark hover:dark:bg-geo-primary-muted"
              onClick={runAudit}
              disabled={loading}
            >
              {loading ? "Running…" : "Run GEO Audit"}
            </Button>
          </CardContent>
        </Card>

        {progress && (
          <div className="mt-6">
            <AuditProgressDisplay {...progress} />
          </div>
        )}

        {error && (
          <Card className="mt-6 border-destructive/50">
            <CardContent className="pt-6">
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}
      </main>

      {report && (
        <div className="mt-6 flex flex-col gap-4">
          <div className="flex justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={downloadReportPdf}
              disabled={pdfLoading}
              className="gap-2 border-geo-border"
            >
              <FileDown className="h-4 w-4" />
              {pdfLoading ? "Generating…" : "Download PDF"}
            </Button>
          </div>
          <div
            ref={reportRef}
            id="geo-report-pdf"
            className="geo-report-wrapper mt-0 w-full"
            suppressHydrationWarning
          >
            <ReportLayout>
            <ExecutiveSummary report={report} />
            <SoMScore report={report} />
            <ShareOfVoice report={report} />
            <Evidence report={report} />
            <CompetitorAnalysis report={report} />
            <CitationSources report={report} />
            <ContentGapAnalysis report={report} />
            <Recommendations report={report} />
            <Roadmap90 report={report} />
            </ReportLayout>
          </div>
        </div>
      )}
    </>
  );
}
