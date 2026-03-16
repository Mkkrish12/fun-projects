"use client";

import type { AuditProgress } from "@/lib/geo-agent/run-audit";

export interface AuditProgressDisplayProps extends AuditProgress {}

export function AuditProgressDisplay({
  step,
  message,
  queries,
  currentQuery,
}: AuditProgressDisplayProps) {
  return (
    <div className="rounded-lg border bg-card p-4 text-sm">
      <div className="font-medium text-primary">{step}</div>
      <p className="mt-1 text-muted-foreground">{message}</p>
      {queries && queries.length > 0 && (
        <ul className="mt-2 list-inside list-disc text-muted-foreground">
          {queries.slice(0, 10).map((q, i) => (
            <li key={i}>{q}</li>
          ))}
          {queries.length > 10 && <li>…and {queries.length - 10} more</li>}
        </ul>
      )}
      {currentQuery && (
        <p className="mt-2 text-xs text-muted-foreground">
          Current: {currentQuery.slice(0, 60)}…
        </p>
      )}
    </div>
  );
}
