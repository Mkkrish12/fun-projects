"use client";

import type { AuditProgress } from "@/lib/geo-agent/run-audit";
import { CheckCircle2, Loader2 } from "lucide-react";

export interface AuditProgressDisplayProps extends AuditProgress {}

export function AuditProgressDisplay({
  step,
  message,
  queries,
  currentQuery,
}: AuditProgressDisplayProps) {
  const isDone = step === "done";

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-start gap-3">
        {isDone ? (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/10">
            <CheckCircle2 className="h-5 w-5 text-brand" />
          </div>
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground capitalize">{step}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">{message}</p>
        </div>
      </div>

      {queries && queries.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
            Queries ({queries.length})
          </p>
          <div className="space-y-1.5">
            {queries.slice(0, 5).map((q, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand/60 shrink-0" />
                <span className="truncate">{q}</span>
              </div>
            ))}
            {queries.length > 5 && (
              <p className="text-xs text-muted-foreground pl-3.5">
                +{queries.length - 5} more queries
              </p>
            )}
          </div>
        </div>
      )}

      {currentQuery && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
            Currently Processing
          </p>
          <p className="text-sm text-foreground truncate">{currentQuery}</p>
        </div>
      )}
    </div>
  );
}
