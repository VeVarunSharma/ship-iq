/**
 * API Route: Sprint Intelligence Report
 * GET /api/sprint-report?repo=owner/repo&days=14
 */

import { NextRequest, NextResponse } from "next/server";
import { createAgent } from "@/agent/index";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const repo = searchParams.get("repo");
    const days = parseInt(searchParams.get("days") || "14", 10);

    if (!repo) {
      return NextResponse.json(
        { error: "Missing required query parameter: repo" },
        { status: 400 },
      );
    }

    const agent = createAgent();
    const report = await agent.generateSprintReport(repo, days);

    return NextResponse.json(report);
  } catch (error) {
    console.error("[API] sprint-report error:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 },
    );
  }
}
