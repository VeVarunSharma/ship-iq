/**
 * API Route: Goals & OKR Progress
 * GET /api/goals?repo=owner/repo
 */

import { NextRequest, NextResponse } from "next/server";
import { createAgent } from "@/agent/index";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const repo = searchParams.get("repo");

    if (!repo) {
      return NextResponse.json(
        { error: "Missing required query parameter: repo" },
        { status: 400 },
      );
    }

    const agent = createAgent();
    const goals = await agent.getGoalProgress(repo);

    return NextResponse.json({
      goals,
      filters: {
        categories: [...new Set(goals.map((g) => g.category))],
        teams: [],
      },
    });
  } catch (error) {
    console.error("[API] goals error:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 },
    );
  }
}
