"use client";

import { useState } from "react";
import { PRActivityCard } from "@/components/dashboard/pr-activity-card";
import { Badge } from "@/components/ui/badge";
import type { EnrichedPR, PRClassification } from "@/types/github";

// Demo data — in production, fetched from /api/activity
const demoActivity: EnrichedPR[] = [
  {
    number: 142,
    title: "Add retry logic to payment processing pipeline",
    body: null,
    state: "closed",
    merged: true,
    mergedAt: "2026-02-14T10:00:00Z",
    createdAt: "2026-02-11T08:00:00Z",
    updatedAt: "2026-02-14T10:00:00Z",
    closedAt: "2026-02-14T10:00:00Z",
    author: { login: "alexr", avatarUrl: "", name: "Alex Rivera" },
    labels: [
      { name: "feature", color: "0e8a16" },
      { name: "churn-reduction", color: "fbca04" },
    ],
    additions: 342,
    deletions: 45,
    changedFiles: 8,
    htmlUrl: "https://github.com/contoso/platform/pull/142",
    repo: "contoso/platform",
    classification: "feature",
    businessContext: {
      summary:
        "Reduces payment failures by 40%, directly supporting the churn reduction OKR. VP of Product Sarah Chen discussed this in last week's leadership sync.",
      relatedConversations: [
        '📧 Email: "Payment reliability update" from Sarah Chen',
        '📅 Meeting: "Leadership Sync: Payment Roadmap Review"',
      ],
      stakeholders: [
        "Sarah Chen (VP Product, Product)",
        "Jordan Lee (Customer Success Manager, Customer Success)",
      ],
      goalMapping: ["Reduce Customer Churn by 5% [Revenue]"],
    },
  },
  {
    number: 139,
    title: "Fix race condition in checkout session handler",
    body: null,
    state: "closed",
    merged: true,
    mergedAt: "2026-02-13T09:00:00Z",
    createdAt: "2026-02-10T14:00:00Z",
    updatedAt: "2026-02-13T09:00:00Z",
    closedAt: "2026-02-13T09:00:00Z",
    author: { login: "alexr", avatarUrl: "", name: "Alex Rivera" },
    labels: [
      { name: "bug", color: "d73a4a" },
      { name: "customer-impact", color: "e11d48" },
    ],
    additions: 156,
    deletions: 89,
    changedFiles: 4,
    htmlUrl: "https://github.com/contoso/platform/pull/139",
    repo: "contoso/platform",
    classification: "bug-fix",
    businessContext: {
      summary:
        "Resolves intermittent checkout failures reported by 3 enterprise customers. Customer Success escalated this last week.",
      relatedConversations: [
        '💬 Teams: "Hey team, just got off a call with Acme Corp..."',
      ],
      stakeholders: ["Jordan Lee (Customer Success Manager, Customer Success)"],
      goalMapping: ["Reduce Customer Churn by 5% [Revenue]"],
    },
  },
  {
    number: 137,
    title: "Upgrade monitoring stack to OpenTelemetry v2",
    body: null,
    state: "closed",
    merged: true,
    mergedAt: "2026-02-11T16:00:00Z",
    createdAt: "2026-02-07T10:00:00Z",
    updatedAt: "2026-02-11T16:00:00Z",
    closedAt: "2026-02-11T16:00:00Z",
    author: { login: "chrism", avatarUrl: "", name: "Chris Martinez" },
    labels: [
      { name: "infrastructure", color: "0075ca" },
      { name: "reliability", color: "008672" },
    ],
    additions: 512,
    deletions: 234,
    changedFiles: 15,
    htmlUrl: "https://github.com/contoso/platform/pull/137",
    repo: "contoso/platform",
    classification: "infrastructure",
    businessContext: {
      summary:
        "Improves observability for faster incident detection, supporting the 99.95% uptime goal. CTO reviewed in SRE sync.",
      relatedConversations: ['📅 Meeting: "SRE Sync" with CTO'],
      stakeholders: ["Priya Patel (CTO, Executive)"],
      goalMapping: ["Achieve 99.95% Platform Uptime [Reliability]"],
    },
  },
  {
    number: 135,
    title: "Refactor authentication middleware for multi-tenant support",
    body: null,
    state: "closed",
    merged: true,
    mergedAt: "2026-02-10T16:00:00Z",
    createdAt: "2026-02-05T09:00:00Z",
    updatedAt: "2026-02-10T16:00:00Z",
    closedAt: "2026-02-10T16:00:00Z",
    author: { login: "mayaj", avatarUrl: "", name: "Maya Johnson" },
    labels: [{ name: "tech-debt", color: "e4e669" }],
    additions: 289,
    deletions: 178,
    changedFiles: 11,
    htmlUrl: "https://github.com/contoso/platform/pull/135",
    repo: "contoso/platform",
    classification: "tech-debt",
    businessContext: {
      summary:
        "Enables multi-tenant architecture needed for enterprise tier expansion. Product team has been discussing this in roadmap reviews.",
      relatedConversations: [],
      stakeholders: ["Sarah Chen (VP Product, Product)"],
      goalMapping: [],
    },
  },
  {
    number: 133,
    title: "Patch CVE-2026-1234 in JSON parser dependency",
    body: null,
    state: "closed",
    merged: true,
    mergedAt: "2026-02-08T11:00:00Z",
    createdAt: "2026-02-07T15:00:00Z",
    updatedAt: "2026-02-08T11:00:00Z",
    closedAt: "2026-02-08T11:00:00Z",
    author: { login: "chrism", avatarUrl: "", name: "Chris Martinez" },
    labels: [
      { name: "security", color: "b60205" },
      { name: "critical", color: "b60205" },
    ],
    additions: 23,
    deletions: 12,
    changedFiles: 2,
    htmlUrl: "https://github.com/contoso/platform/pull/133",
    repo: "contoso/platform",
    classification: "security",
    businessContext: {
      summary:
        "Critical security patch addressing a known vulnerability. Required for SOC 2 compliance.",
      relatedConversations: ['📧 Email: "Security advisory" from CISO office'],
      stakeholders: ["Security Team"],
      goalMapping: [],
    },
  },
  {
    number: 130,
    title: "Update API docs for new v3 endpoints",
    body: null,
    state: "closed",
    merged: true,
    mergedAt: "2026-02-06T14:00:00Z",
    createdAt: "2026-02-04T11:00:00Z",
    updatedAt: "2026-02-06T14:00:00Z",
    closedAt: "2026-02-06T14:00:00Z",
    author: { login: "mayaj", avatarUrl: "", name: "Maya Johnson" },
    labels: [{ name: "documentation", color: "0075ca" }],
    additions: 456,
    deletions: 12,
    changedFiles: 6,
    htmlUrl: "https://github.com/contoso/platform/pull/130",
    repo: "contoso/platform",
    classification: "documentation",
    businessContext: {
      summary:
        "Documentation for the new API version that partners are waiting for. Improves developer onboarding experience.",
      relatedConversations: [],
      stakeholders: [],
      goalMapping: ["Increase Developer Velocity by 20% [Engineering]"],
    },
  },
];

const classificationFilters: {
  value: PRClassification | "all";
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "feature", label: "Features" },
  { value: "bug-fix", label: "Bug Fixes" },
  { value: "tech-debt", label: "Tech Debt" },
  { value: "security", label: "Security" },
  { value: "infrastructure", label: "Infrastructure" },
  { value: "documentation", label: "Documentation" },
];

export default function ActivityPage() {
  const [filter, setFilter] = useState<PRClassification | "all">("all");

  const filtered =
    filter === "all"
      ? demoActivity
      : demoActivity.filter((pr) => pr.classification === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">PR Activity Feed</h1>
        <p className="text-muted-foreground mt-1">
          Recent pull requests enriched with business context from Work IQ.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {classificationFilters.map(({ value, label }) => (
          <Badge
            key={value}
            variant={filter === value ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => setFilter(value)}
          >
            {label}
            {value !== "all" && (
              <span className="ml-1">
                (
                {
                  demoActivity.filter((pr) => pr.classification === value)
                    .length
                }
                )
              </span>
            )}
          </Badge>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((pr) => (
          <PRActivityCard key={pr.number} pr={pr} />
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-8">
            No PRs matching this filter.
          </p>
        )}
      </div>
    </div>
  );
}
