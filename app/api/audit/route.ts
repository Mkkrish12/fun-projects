import { NextRequest, NextResponse } from "next/server";
import { runAudit } from "@/lib/geo-agent/run-audit";
import type { AuditProgress } from "@/lib/geo-agent/run-audit";

export const maxDuration = 300;

function sseMessage(event: string, data: unknown): string {
  return `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const brand = typeof body.brand === "string" ? body.brand.trim() : null;
    const stream = Boolean(body.stream);

    if (!brand || brand === "__other__") {
      return NextResponse.json(
        { error: "Missing or invalid 'brand' in request body" },
        { status: 400 }
      );
    }

    const rawCount = body.promptCount ?? body.numPrompts ?? 10;
    const promptCount = Math.min(15, Math.max(1, Number(rawCount) || 10));
    const rawSystems = body.systems;
    const systems: ("tavily" | "groq")[] =
      Array.isArray(rawSystems) && rawSystems.length > 0
        ? [...new Set(rawSystems.filter((s: string) => s === "tavily" || s === "groq"))]
        : ["tavily", "groq"];
    if (systems.length === 0) {
      return NextResponse.json(
        { error: "At least one system (tavily or groq) must be selected." },
        { status: 400 }
      );
    }

    const env = {
      TAVILY_API_KEY: process.env.TAVILY_API_KEY,
      GROQ_API_KEY: process.env.GROQ_API_KEY,
    };

    if (systems.includes("tavily") && !env.TAVILY_API_KEY) {
      return NextResponse.json(
        { error: "TAVILY_API_KEY is not configured" },
        { status: 503 }
      );
    }

    if (!env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "GROQ_API_KEY is not configured (required for query generation and extraction)" },
        { status: 503 }
      );
    }

    const auditOptions = { promptCount, systems };

    if (!stream) {
      const report = await runAudit(brand, env, undefined, auditOptions);
      return NextResponse.json(report);
    }

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        const push = (chunk: string) => controller.enqueue(encoder.encode(chunk));
        try {
          const report = await runAudit(brand, env, (p: AuditProgress) => {
            push(sseMessage("progress", p));
          }, auditOptions);
          push(sseMessage("report", report));
        } catch (err) {
          const message = err instanceof Error ? err.message : "Audit failed";
          push(sseMessage("error", { error: message }));
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-store",
        Connection: "keep-alive",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Audit failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
