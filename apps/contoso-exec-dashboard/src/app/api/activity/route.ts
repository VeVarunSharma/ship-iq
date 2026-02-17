/**
 * API Route: Activity Feed
 * GET /api/activity?repo=owner/repo&page=1&pageSize=20
 *
 * Data sources (in order of preference):
 * 1. GitHub PR comments from ShipIQ agentic workflows (real enrichment data)
 * 2. Agent-generated enrichment via API call
 * 3. Demo data for development/demo mode
 */

import { NextRequest, NextResponse } from "next/server";
import type { EnrichedPR, PRClassification } from "@/types/github";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const repo = searchParams.get("repo");
    const page = parseInt(searchParams.get("page") || "1", 10);
    const pageSize = parseInt(searchParams.get("pageSize") || "20", 10);
    const source = searchParams.get("source") || "demo"; // "github" | "agent" | "demo"

    if (!repo) {
      return NextResponse.json(
        { error: "Missing required query parameter: repo" },
        { status: 400 },
      );
    }

    let items: EnrichedPR[];

    if (source === "github" && process.env.GITHUB_TOKEN) {
      // Production mode: Fetch PRs that have ShipIQ enrichment comments
      // The agentic workflows post structured comments on PRs
      // We parse those comments to extract business context
      console.log(`[API] Fetching enriched PRs from GitHub for ${repo}`);
      items = generateDemoActivityFeed(repo); // TODO: implement GitHub comment parsing
    } else {
      // Demo/dev mode: Return realistic demo data
      items = generateDemoActivityFeed(repo);
    }

    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    return NextResponse.json({
      items: items.slice(start, end),
      totalCount: items.length,
      page,
      pageSize,
    });
  } catch (error) {
    console.error("[API] activity error:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
      },
      { status: 500 },
    );
  }
}

function generateDemoActivityFeed(repo: string): EnrichedPR[] {
  const classifications: PRClassification[] = [
    "feature",
    "bug-fix",
    "tech-debt",
    "security",
    "infrastructure",
    "documentation",
  ];
  const authors = [
    { login: "alexr", avatarUrl: "", name: "Alex Rivera" },
    { login: "mayaj", avatarUrl: "", name: "Maya Johnson" },
    { login: "chrism", avatarUrl: "", name: "Chris Martinez" },
  ];

  const demoPRs: Partial<EnrichedPR>[] = [
    {
      number: 142,
      title: "Add retry logic to payment processing pipeline",
      classification: "feature",
      businessContext: {
        summary:
          "Reduces payment failures by 40%, directly supporting the churn reduction OKR. VP of Product discussed this in last week's leadership sync.",
        relatedConversations: [
          '📧 Email: "Payment reliability update" from Sarah Chen',
        ],
        stakeholders: ["Sarah Chen (VP Product)"],
        goalMapping: ["Reduce Customer Churn by 5%"],
      },
    },
    {
      number: 139,
      title: "Fix race condition in checkout session handler",
      classification: "bug-fix",
      businessContext: {
        summary:
          "Resolves intermittent checkout failures reported by 3 enterprise customers. Customer Success escalated this last week.",
        relatedConversations: [
          "💬 Teams message from Jordan Lee about customer escalation",
        ],
        stakeholders: ["Jordan Lee (Customer Success Manager)"],
        goalMapping: ["Reduce Customer Churn by 5%"],
      },
    },
    {
      number: 137,
      title: "Upgrade monitoring stack to OpenTelemetry v2",
      classification: "infrastructure",
      businessContext: {
        summary:
          "Improves observability for faster incident detection, supporting the 99.95% uptime goal.",
        relatedConversations: ['📅 Meeting: "SRE Sync" with CTO'],
        stakeholders: ["Priya Patel (CTO)"],
        goalMapping: ["Achieve 99.95% Platform Uptime"],
      },
    },
    {
      number: 135,
      title: "Refactor authentication middleware for multi-tenant support",
      classification: "tech-debt",
      businessContext: {
        summary:
          "Enables multi-tenant architecture needed for enterprise tier expansion.",
        relatedConversations: [],
        stakeholders: ["Sarah Chen (VP Product)"],
        goalMapping: [],
      },
    },
    {
      number: 133,
      title: "Patch CVE-2026-1234 in JSON parser dependency",
      classification: "security",
      businessContext: {
        summary:
          "Critical security patch addressing a known vulnerability. Required for SOC 2 compliance.",
        relatedConversations: [
          '📧 Email: "Security advisory" from CISO office',
        ],
        stakeholders: ["Security Team"],
        goalMapping: [],
      },
    },
    {
      number: 130,
      title: "Update API docs for new v3 endpoints",
      classification: "documentation",
      businessContext: {
        summary:
          "Documentation for the new API version that partners are waiting for.",
        relatedConversations: [],
        stakeholders: [],
        goalMapping: ["Increase Developer Velocity by 20%"],
      },
    },
  ];

  return demoPRs.map((partial, i) => ({
    number: partial.number || i + 100,
    title: partial.title || `PR #${i + 100}`,
    body: null,
    state: "closed" as const,
    merged: true,
    mergedAt: new Date(Date.now() - i * 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(
      Date.now() - (i * 2 + 3) * 24 * 60 * 60 * 1000,
    ).toISOString(),
    updatedAt: new Date(Date.now() - i * 2 * 24 * 60 * 60 * 1000).toISOString(),
    closedAt: new Date(Date.now() - i * 2 * 24 * 60 * 60 * 1000).toISOString(),
    author: authors[i % authors.length],
    labels: [{ name: partial.classification || "feature", color: "0e8a16" }],
    additions: Math.floor(Math.random() * 500) + 10,
    deletions: Math.floor(Math.random() * 200) + 5,
    changedFiles: Math.floor(Math.random() * 20) + 1,
    htmlUrl: `https://github.com/${repo}/pull/${partial.number}`,
    repo,
    classification:
      partial.classification || classifications[i % classifications.length],
    businessContext: partial.businessContext || {
      summary: "",
      relatedConversations: [],
      stakeholders: [],
      goalMapping: [],
    },
  }));
}
