/**
 * API Route: PR Enrichment
 * POST /api/enrich-pr
 * Body: { repo: string, prNumber: number }
 */

import { NextRequest, NextResponse } from "next/server";
import { createAgent } from "@/agent/index";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { repo, prNumber } = body;

    if (!repo || !prNumber) {
      return NextResponse.json(
        { error: "Missing required fields: repo, prNumber" },
        { status: 400 },
      );
    }

    const agent = createAgent();
    const enriched = await agent.enrichPR(repo, prNumber);

    return NextResponse.json(enriched);
  } catch (error) {
    console.error("[API] enrich-pr error:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 },
    );
  }
}
