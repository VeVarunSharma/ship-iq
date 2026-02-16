"use client";

import { SprintSummary } from "@/components/dashboard/sprint-summary";
import { VelocityChart } from "@/components/dashboard/velocity-chart";
import { PRActivityCard } from "@/components/dashboard/pr-activity-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SprintReport, SprintVelocityPoint } from "@/types/sprint";
import type { EnrichedPR } from "@/types/github";
import { BarChart3 } from "lucide-react";

// Demo data — in production, fetched from /api/sprint-report
const demoReport: SprintReport = {
  repo: "contoso/platform",
  timeRange: { from: "2026-02-02", to: "2026-02-16", days: 14 },
  executiveSummary:
    "Strong sprint with 6 items delivered. Payment retry logic shipped — expected to reduce churn by 2%. Critical security vulnerability patched. Three enterprise customer escalations resolved via checkout race condition fix.",
  businessValueDelivered: {
    category: "feature",
    count: 2,
    items: [
      {
        type: "feature",
        title: "Add retry logic to payment processing pipeline",
        prNumber: 142,
        repo: "contoso/platform",
        author: "alexr",
        businessContext:
          "Reduces payment failures by 40%, directly supporting the churn reduction OKR.",
        goalMapping: ["Reduce Customer Churn by 5%"],
        mergedAt: "2026-02-14T10:00:00Z",
      },
      {
        type: "feature",
        title: "Add customer feedback widget to dashboard",
        prNumber: 138,
        repo: "contoso/platform",
        author: "mayaj",
        businessContext: "Enables direct customer feedback collection in-app.",
        goalMapping: [],
        mergedAt: "2026-02-12T14:00:00Z",
      },
    ],
  },
  riskReduction: {
    category: "bug-fix",
    count: 1,
    items: [
      {
        type: "bug-fix",
        title: "Fix race condition in checkout session handler",
        prNumber: 139,
        repo: "contoso/platform",
        author: "alexr",
        businessContext:
          "Resolves intermittent checkout failures reported by 3 enterprise customers.",
        goalMapping: ["Reduce Customer Churn by 5%"],
        mergedAt: "2026-02-13T09:00:00Z",
      },
    ],
  },
  techDebtAddressed: {
    category: "tech-debt",
    count: 1,
    items: [
      {
        type: "tech-debt",
        title: "Refactor authentication middleware for multi-tenant support",
        prNumber: 135,
        repo: "contoso/platform",
        author: "chrism",
        businessContext:
          "Enables multi-tenant architecture needed for enterprise tier expansion.",
        goalMapping: [],
        mergedAt: "2026-02-10T16:00:00Z",
      },
    ],
  },
  securityImprovements: {
    category: "security",
    count: 1,
    items: [
      {
        type: "security",
        title: "Patch CVE-2026-1234 in JSON parser dependency",
        prNumber: 133,
        repo: "contoso/platform",
        author: "chrism",
        businessContext:
          "Critical security patch required for SOC 2 compliance.",
        goalMapping: [],
        mergedAt: "2026-02-08T11:00:00Z",
      },
    ],
  },
  allItems: [],
  crossTeamCollaboration: [
    {
      team1: "Platform",
      team2: "Frontend",
      sharedPRs: 3,
      collaborators: ["alexr", "mayaj"],
    },
    {
      team1: "SRE",
      team2: "Platform",
      sharedPRs: 2,
      collaborators: ["chrism", "alexr"],
    },
  ],
  whatsNext: [
    'Upcoming: "Q1 OKR Review" meeting on Feb 20',
    "Customer Success team follow-up with Acme Corp on checkout improvements",
    "SRE team planning next reliability sprint",
  ],
  velocityHistory: [],
  enrichedPRs: [],
  generatedAt: new Date().toISOString(),
};

const demoVelocity: SprintVelocityPoint[] = [
  {
    sprintLabel: "Sprint 8",
    startDate: "2025-12-08",
    endDate: "2025-12-22",
    prsDelivered: 8,
    issuesClosed: 12,
    features: 3,
    bugFixes: 3,
    techDebt: 2,
  },
  {
    sprintLabel: "Sprint 9",
    startDate: "2025-12-22",
    endDate: "2026-01-05",
    prsDelivered: 5,
    issuesClosed: 8,
    features: 2,
    bugFixes: 2,
    techDebt: 1,
  },
  {
    sprintLabel: "Sprint 10",
    startDate: "2026-01-05",
    endDate: "2026-01-19",
    prsDelivered: 10,
    issuesClosed: 15,
    features: 4,
    bugFixes: 3,
    techDebt: 3,
  },
  {
    sprintLabel: "Sprint 11",
    startDate: "2026-01-19",
    endDate: "2026-02-02",
    prsDelivered: 7,
    issuesClosed: 11,
    features: 3,
    bugFixes: 2,
    techDebt: 2,
  },
  {
    sprintLabel: "Sprint 12",
    startDate: "2026-02-02",
    endDate: "2026-02-16",
    prsDelivered: 6,
    issuesClosed: 9,
    features: 2,
    bugFixes: 1,
    techDebt: 1,
  },
];

export default function SprintPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Sprint Intelligence
        </h1>
        <p className="text-muted-foreground mt-1">
          Business-contextualized sprint report — what was delivered and why it
          matters.
        </p>
      </div>

      <SprintSummary report={demoReport} />

      <VelocityChart data={demoVelocity} />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Sprint Items Detail
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            ...demoReport.businessValueDelivered.items,
            ...demoReport.riskReduction.items,
            ...demoReport.techDebtAddressed.items,
            ...demoReport.securityImprovements.items,
          ].map((item) => (
            <PRActivityCard
              key={item.prNumber}
              pr={{
                number: item.prNumber,
                title: item.title,
                body: null,
                state: "closed",
                merged: true,
                mergedAt: item.mergedAt,
                createdAt: item.mergedAt,
                updatedAt: item.mergedAt,
                closedAt: item.mergedAt,
                author: { login: item.author, avatarUrl: "" },
                labels: [{ name: item.type, color: "" }],
                additions: 0,
                deletions: 0,
                changedFiles: 0,
                htmlUrl: `https://github.com/${item.repo}/pull/${item.prNumber}`,
                repo: item.repo,
                classification: item.type,
                businessContext: {
                  summary: item.businessContext,
                  relatedConversations: [],
                  stakeholders: [],
                  goalMapping: item.goalMapping,
                },
              }}
            />
          ))}
        </CardContent>
      </Card>

      {demoReport.crossTeamCollaboration.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Cross-Team Collaboration</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {demoReport.crossTeamCollaboration.map((collab, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-md border p-3"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {collab.team1} ↔ {collab.team2}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Collaborators: {collab.collaborators.join(", ")}
                    </p>
                  </div>
                  <span className="text-sm font-medium">
                    {collab.sharedPRs} shared PRs
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
