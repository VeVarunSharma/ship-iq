/**
 * API Route: Stakeholder Map Data
 * GET /api/stakeholders?repo=owner/repo
 */

import { NextRequest, NextResponse } from "next/server";
import type { StakeholderMapData } from "@/types/dashboard";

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

    // In production, this would query Work IQ and map relationships
    // For now, return demo data that demonstrates the data shape
    const data: StakeholderMapData = {
      nodes: [
        {
          id: "eng-1",
          name: "Alex Rivera",
          role: "engineering",
          department: "Platform",
          engagementScore: 92,
          recentTopics: ["API reliability", "Performance"],
        },
        {
          id: "eng-2",
          name: "Maya Johnson",
          role: "engineering",
          department: "Frontend",
          engagementScore: 85,
          recentTopics: ["Checkout flow", "Accessibility"],
        },
        {
          id: "biz-1",
          name: "Sarah Chen",
          role: "product",
          department: "Product",
          engagementScore: 88,
          recentTopics: ["Churn reduction", "Feature prioritization"],
        },
        {
          id: "biz-2",
          name: "Jordan Lee",
          role: "business",
          department: "Customer Success",
          engagementScore: 75,
          recentTopics: ["Enterprise onboarding", "Client feedback"],
        },
        {
          id: "lead-1",
          name: "Priya Patel",
          role: "leadership",
          department: "Executive",
          engagementScore: 65,
          recentTopics: ["Q1 OKRs", "Platform strategy"],
        },
        {
          id: "eng-3",
          name: "Chris Martinez",
          role: "engineering",
          department: "SRE",
          engagementScore: 78,
          recentTopics: ["Uptime", "Incident response"],
        },
      ],
      edges: [
        {
          source: "eng-1",
          target: "biz-1",
          strength: 0.9,
          context: "Regular sync on API reliability goals",
        },
        {
          source: "eng-2",
          target: "biz-1",
          strength: 0.7,
          context: "Checkout flow features discussion",
        },
        {
          source: "eng-1",
          target: "lead-1",
          strength: 0.6,
          context: "Weekly CTO updates",
        },
        {
          source: "biz-2",
          target: "eng-2",
          strength: 0.8,
          context: "Customer feedback loop for frontend",
        },
        {
          source: "eng-3",
          target: "lead-1",
          strength: 0.5,
          context: "Incident briefings",
        },
        {
          source: "biz-1",
          target: "lead-1",
          strength: 0.85,
          context: "OKR planning and review",
        },
      ],
      gaps: [
        {
          area: "Security Engineering",
          description:
            "No business stakeholder actively engaged with the security team",
        },
        {
          area: "Data Platform",
          description:
            "Limited cross-functional visibility into data engineering work",
        },
      ],
    };

    return NextResponse.json(data);
  } catch (error) {
    console.error("[API] stakeholders error:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 },
    );
  }
}
