"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { FileDown, ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
    setProgress({ step: "starting", message: "Starting GEO audit..." });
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
                    message: data.message ?? "Running...",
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
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-6xl mx-auto flex h-14 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-sm hidden sm:inline">Back</span>
            </Link>
            <div className="h-4 w-px bg-border" />
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-foreground">
                <Sparkles className="h-3.5 w-3.5 text-background" />
              </div>
              <span className="font-semibold text-foreground">GEO Agent</span>
            </Link>
          </div>
          {report && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={downloadReportPdf}
              disabled={pdfLoading}
              className="gap-2"
            >
              <FileDown className="h-4 w-4" />
              <span className="hidden sm:inline">
                {pdfLoading ? "Generating..." : "Download PDF"}
              </span>
            </Button>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8 lg:py-12">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
            GEO Audit
          </h1>
          <p className="mt-2 text-muted-foreground">
            Measure your brand&apos;s Share of Model in AI-generated answers. Real-time data only.
          </p>
        </div>

        {/* Audit configuration card */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg">Configure Audit</CardTitle>
            <CardDescription>
              Select your brand and customize the audit parameters
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Brand picker */}
            <BrandPicker value={brand} onChange={setBrand} />

            {/* Search systems */}
            <div>
              <label className="text-sm font-medium text-foreground">
                Search Systems
              </label>
              <p className="mt-1 text-sm text-muted-foreground">
                Select which AI systems to query. At least one required.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(["tavily", "groq"] as const).map((sys) => {
                  const isSelected = systems.includes(sys);
                  const label = sys === "tavily" ? "Tavily" : "Groq";
                  const isLocked = isSelected && systems.length <= 1;
                  return (
                    <button
                      key={sys}
                      type="button"
                      onClick={() => {
                        if (isLocked) return;
                        setSystems((prev) =>
                          isSelected ? prev.filter((s) => s !== sys) : [...prev, sys]
                        );
                      }}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                        isSelected
                          ? "bg-foreground text-background"
                          : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                      } ${isLocked ? "cursor-not-allowed opacity-70" : ""}`}
                      title={isLocked ? "Keep at least one system selected" : undefined}
                    >
                      <span className={`h-2 w-2 rounded-full ${isSelected ? "bg-brand" : "bg-muted-foreground/30"}`} />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Prompt count */}
            <div>
              <label className="text-sm font-medium text-foreground">
                Number of Prompts
              </label>
              <p className="mt-1 text-sm text-muted-foreground">
                Each prompt is run on every selected system. Slide from 1 to 15.
              </p>
              <div className="mt-3 flex items-center gap-4">
                <input
                  type="range"
                  min={1}
                  max={15}
                  value={promptCount}
                  onChange={(e) => setPromptCount(Number(e.target.value))}
                  className="h-2 flex-1 max-w-xs cursor-pointer appearance-none rounded-full bg-muted accent-foreground"
                  aria-label="Number of prompts"
                />
                <span className="min-w-[3rem] text-center rounded-lg bg-muted px-3 py-1.5 text-sm font-semibold tabular-nums text-foreground">
                  {promptCount}
                </span>
              </div>
            </div>

            {/* Run button */}
            <div className="pt-2">
              <Button
                onClick={runAudit}
                disabled={loading}
                size="lg"
                className="w-full sm:w-auto bg-foreground text-background hover:bg-foreground/90"
              >
                {loading ? (
                  <>
                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                    Running Audit...
                  </>
                ) : (
                  "Run GEO Audit"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Progress display */}
        {progress && (
          <div className="mt-6">
            <AuditProgressDisplay {...progress} />
          </div>
        )}

        {/* Error display */}
        {error && (
          <Card className="mt-6 border-destructive/50 bg-destructive/5">
            <CardContent className="pt-6">
              <p className="text-destructive font-medium">{error}</p>
            </CardContent>
          </Card>
        )}
      </main>

      {/* Report section */}
      {report && (
        <div className="mt-8">
          <div
            ref={reportRef}
            id="geo-report-pdf"
            className="geo-report-wrapper w-full"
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
