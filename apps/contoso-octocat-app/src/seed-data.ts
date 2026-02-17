/**
 * Contoso Octocat App — Seed Data
 *
 * Single source of truth for all demo artifacts that get seeded into the
 * target GitHub repository. Derived from the ShipIQ executive dashboard's
 * mock data so the real GitHub artifacts match what the dashboard displays.
 */

import type {
  SeedLabel,
  SeedMilestone,
  SeedTeamMember,
  SeedIssue,
  SeedPullRequest,
} from "./types.js";

// ──────────────────────────────────────────────
// Labels
// ──────────────────────────────────────────────

export const SEED_LABELS: SeedLabel[] = [
  // PR classification labels
  {
    name: "feature",
    color: "0e8a16",
    description: "New feature or enhancement",
  },
  { name: "bug", color: "d73a4a", description: "Bug fix" },
  {
    name: "tech-debt",
    color: "e4e669",
    description: "Technical debt / refactoring",
  },
  {
    name: "security",
    color: "b60205",
    description: "Security patch or improvement",
  },
  {
    name: "infrastructure",
    color: "0075ca",
    description: "Infrastructure / SRE work",
  },
  {
    name: "documentation",
    color: "0075ca",
    description: "Documentation updates",
  },

  // Goal-mapping labels
  {
    name: "churn-reduction",
    color: "fbca04",
    description: "Maps to: Reduce Customer Churn by 5%",
  },
  {
    name: "customer-impact",
    color: "e11d48",
    description: "Directly impacts customer experience",
  },
  {
    name: "reliability",
    color: "008672",
    description: "Maps to: Achieve 99.95% Platform Uptime",
  },
  {
    name: "critical",
    color: "b60205",
    description: "Critical priority item",
  },
  {
    name: "dx",
    color: "7057ff",
    description: "Maps to: Increase Developer Velocity by 20%",
  },
];

// ──────────────────────────────────────────────
// Milestones
// ──────────────────────────────────────────────

export const SEED_MILESTONES: SeedMilestone[] = [
  {
    title: "Sprint 12",
    description:
      "Sprint 12 (Feb 2 – Feb 16, 2026). Focus: payment reliability, security patches, multi-tenant support.",
    dueOn: "2026-02-16T23:59:59Z",
    state: "open",
  },
  {
    title: "Q1 Churn Initiative",
    description:
      "Q1 2026 initiative to reduce customer churn by 5%. Key levers: checkout reliability, payment retry, and customer feedback.",
    dueOn: "2026-03-31T23:59:59Z",
    state: "open",
  },
];

// ──────────────────────────────────────────────
// Team Members
// ──────────────────────────────────────────────

export const SEED_TEAM_MEMBERS: SeedTeamMember[] = [
  {
    login: "alexr",
    name: "Alex Rivera",
    role: "Senior Platform Engineer",
    department: "Platform",
  },
  {
    login: "mayaj",
    name: "Maya Johnson",
    role: "Frontend Engineer",
    department: "Frontend",
  },
  {
    login: "chrism",
    name: "Chris Martinez",
    role: "SRE Lead",
    department: "SRE",
  },
];

// ──────────────────────────────────────────────
// Issues — mirror the dashboard's PR activity feed
// ──────────────────────────────────────────────

function issueBody(opts: {
  classification: string;
  summary: string;
  businessContext: string;
  stakeholders: string[];
  goalMapping: string[];
  changes: { additions: number; deletions: number; files: number };
}): string {
  const stakeholderList =
    opts.stakeholders.length > 0
      ? opts.stakeholders.map((s) => `- ${s}`).join("\n")
      : "- _None identified_";

  const goalList =
    opts.goalMapping.length > 0
      ? opts.goalMapping.map((g) => `- ${g}`).join("\n")
      : "- _No direct goal mapping_";

  return `## Summary

${opts.summary}

## Classification

\`${opts.classification}\`

## Business Context

${opts.businessContext}

## Stakeholders

${stakeholderList}

## Goal Mapping

${goalList}

## Scope

- **Additions:** +${opts.changes.additions}
- **Deletions:** -${opts.changes.deletions}
- **Files changed:** ${opts.changes.files}

---
_This issue was seeded by the Contoso Octocat App for ShipIQ demo purposes._
`;
}

export const SEED_ISSUES: SeedIssue[] = [
  {
    refNumber: 142,
    title: "Add retry logic to payment processing pipeline",
    classification: "feature",
    labels: ["feature", "churn-reduction"],
    milestone: "Sprint 12",
    assignee: "alexr",
    body: issueBody({
      classification: "Feature",
      summary:
        "Implement exponential backoff retry logic for the payment processing pipeline to reduce transient payment failures.",
      businessContext:
        "Reduces payment failures by 40%, directly supporting the churn reduction OKR. VP of Product Sarah Chen discussed this in last week's leadership sync.",
      stakeholders: [
        "Sarah Chen (VP Product, Product)",
        "Jordan Lee (Customer Success Manager, Customer Success)",
      ],
      goalMapping: ["Reduce Customer Churn by 5% [Revenue]"],
      changes: { additions: 342, deletions: 45, files: 8 },
    }),
  },
  {
    refNumber: 139,
    title: "Fix race condition in checkout session handler",
    classification: "bug",
    labels: ["bug", "customer-impact"],
    milestone: "Sprint 12",
    assignee: "alexr",
    body: issueBody({
      classification: "Bug Fix",
      summary:
        "Resolve the race condition in the checkout session handler that causes intermittent session conflicts for concurrent users.",
      businessContext:
        "Resolves intermittent checkout failures reported by 3 enterprise customers. Customer Success escalated this last week.",
      stakeholders: [
        "Jordan Lee (Customer Success Manager, Customer Success)",
      ],
      goalMapping: ["Reduce Customer Churn by 5% [Revenue]"],
      changes: { additions: 156, deletions: 89, files: 4 },
    }),
  },
  {
    refNumber: 137,
    title: "Upgrade monitoring stack to OpenTelemetry v2",
    classification: "infrastructure",
    labels: ["infrastructure", "reliability"],
    milestone: "Sprint 12",
    assignee: "chrism",
    body: issueBody({
      classification: "Infrastructure",
      summary:
        "Upgrade the full monitoring stack from OpenTelemetry v1 to v2, including trace/metric/log pipelines and collector configuration.",
      businessContext:
        "Improves observability for faster incident detection, supporting the 99.95% uptime goal. CTO reviewed in SRE sync.",
      stakeholders: ["Priya Patel (CTO, Executive)"],
      goalMapping: ["Achieve 99.95% Platform Uptime [Reliability]"],
      changes: { additions: 512, deletions: 234, files: 15 },
    }),
  },
  {
    refNumber: 135,
    title: "Refactor authentication middleware for multi-tenant support",
    classification: "tech-debt",
    labels: ["tech-debt"],
    milestone: "Sprint 12",
    assignee: "mayaj",
    body: issueBody({
      classification: "Tech Debt",
      summary:
        "Refactor the authentication middleware to support multi-tenant isolation, enabling per-tenant auth policies and token scoping.",
      businessContext:
        "Enables multi-tenant architecture needed for enterprise tier expansion. Product team has been discussing this in roadmap reviews.",
      stakeholders: ["Sarah Chen (VP Product, Product)"],
      goalMapping: [],
      changes: { additions: 289, deletions: 178, files: 11 },
    }),
  },
  {
    refNumber: 133,
    title: "Patch CVE-2026-1234 in JSON parser dependency",
    classification: "security",
    labels: ["security", "critical"],
    milestone: "Sprint 12",
    assignee: "chrism",
    body: issueBody({
      classification: "Security",
      summary:
        "Patch the CVE-2026-1234 vulnerability in the JSON parser dependency by upgrading to the fixed version.",
      businessContext:
        "Critical security patch addressing a known vulnerability. Required for SOC 2 compliance.",
      stakeholders: ["Security Team"],
      goalMapping: [],
      changes: { additions: 23, deletions: 12, files: 2 },
    }),
  },
  {
    refNumber: 130,
    title: "Update API docs for new v3 endpoints",
    classification: "documentation",
    labels: ["documentation"],
    milestone: "Sprint 12",
    assignee: "mayaj",
    body: issueBody({
      classification: "Documentation",
      summary:
        "Write comprehensive API documentation for all new v3 REST endpoints, including authentication, rate limits, and code examples.",
      businessContext:
        "Documentation for the new API version that partners are waiting for. Improves developer onboarding experience.",
      stakeholders: [],
      goalMapping: ["Increase Developer Velocity by 20% [Engineering]"],
      changes: { additions: 456, deletions: 12, files: 6 },
    }),
  },
];

// ──────────────────────────────────────────────
// Pull Requests — corresponding to each issue
// ──────────────────────────────────────────────

function prBody(opts: {
  issueRef: number;
  classification: string;
  summary: string;
  businessContext: string;
  stakeholders: string[];
  goalMapping: string[];
  changes: { additions: number; deletions: number; files: number };
}): string {
  const stakeholderList =
    opts.stakeholders.length > 0
      ? opts.stakeholders.map((s) => `- ${s}`).join("\n")
      : "- _None identified_";

  const goalList =
    opts.goalMapping.length > 0
      ? opts.goalMapping.map((g) => `- ${g}`).join("\n")
      : "- _No direct goal mapping_";

  return `## Summary

${opts.summary}

Closes #${opts.issueRef}

## Type

\`${opts.classification}\`

## Business Context

${opts.businessContext}

## Stakeholders

${stakeholderList}

## Goal Mapping

${goalList}

## Changes

- **+${opts.changes.additions}** / **-${opts.changes.deletions}** across **${opts.changes.files} files**

---
_This PR was seeded by the Contoso Octocat App for ShipIQ demo purposes._
`;
}

export const SEED_PULL_REQUESTS: SeedPullRequest[] = [
  {
    refNumber: 142,
    title: "Add retry logic to payment processing pipeline",
    classification: "feature",
    branchName: "seed/pr-142-payment-retry-logic",
    labels: ["feature", "churn-reduction"],
    milestone: "Sprint 12",
    assignee: "alexr",
    additions: 342,
    deletions: 45,
    changedFiles: 8,
    autoMerge: true,
    body: prBody({
      issueRef: 142,
      classification: "Feature",
      summary:
        "Implements exponential backoff retry logic for the payment processing pipeline. Includes configurable retry counts, jitter, and dead-letter queue integration.",
      businessContext:
        "Reduces payment failures by 40%, directly supporting the churn reduction OKR. VP of Product Sarah Chen discussed this in last week's leadership sync.",
      stakeholders: [
        "Sarah Chen (VP Product, Product)",
        "Jordan Lee (Customer Success Manager, Customer Success)",
      ],
      goalMapping: ["Reduce Customer Churn by 5% [Revenue]"],
      changes: { additions: 342, deletions: 45, files: 8 },
    }),
  },
  {
    refNumber: 139,
    title: "Fix race condition in checkout session handler",
    classification: "bug",
    branchName: "seed/pr-139-checkout-race-fix",
    labels: ["bug", "customer-impact"],
    milestone: "Sprint 12",
    assignee: "alexr",
    additions: 156,
    deletions: 89,
    changedFiles: 4,
    autoMerge: true,
    body: prBody({
      issueRef: 139,
      classification: "Bug Fix",
      summary:
        "Fixes the race condition in checkout session handler by adding distributed locking and session conflict resolution.",
      businessContext:
        "Resolves intermittent checkout failures reported by 3 enterprise customers. Customer Success escalated this last week.",
      stakeholders: [
        "Jordan Lee (Customer Success Manager, Customer Success)",
      ],
      goalMapping: ["Reduce Customer Churn by 5% [Revenue]"],
      changes: { additions: 156, deletions: 89, files: 4 },
    }),
  },
  {
    refNumber: 137,
    title: "Upgrade monitoring stack to OpenTelemetry v2",
    classification: "infrastructure",
    branchName: "seed/pr-137-otel-v2-upgrade",
    labels: ["infrastructure", "reliability"],
    milestone: "Sprint 12",
    assignee: "chrism",
    additions: 512,
    deletions: 234,
    changedFiles: 15,
    autoMerge: true,
    body: prBody({
      issueRef: 137,
      classification: "Infrastructure",
      summary:
        "Upgrades the monitoring stack to OpenTelemetry v2. Includes new collector config, trace context propagation, and metric pipeline updates.",
      businessContext:
        "Improves observability for faster incident detection, supporting the 99.95% uptime goal. CTO reviewed in SRE sync.",
      stakeholders: ["Priya Patel (CTO, Executive)"],
      goalMapping: ["Achieve 99.95% Platform Uptime [Reliability]"],
      changes: { additions: 512, deletions: 234, files: 15 },
    }),
  },
  {
    refNumber: 135,
    title: "Refactor authentication middleware for multi-tenant support",
    classification: "tech-debt",
    branchName: "seed/pr-135-multitenant-auth",
    labels: ["tech-debt"],
    milestone: "Sprint 12",
    assignee: "mayaj",
    additions: 289,
    deletions: 178,
    changedFiles: 11,
    autoMerge: true,
    body: prBody({
      issueRef: 135,
      classification: "Tech Debt",
      summary:
        "Refactors authentication middleware to support multi-tenant isolation with per-tenant auth policies and token scoping.",
      businessContext:
        "Enables multi-tenant architecture needed for enterprise tier expansion. Product team has been discussing this in roadmap reviews.",
      stakeholders: ["Sarah Chen (VP Product, Product)"],
      goalMapping: [],
      changes: { additions: 289, deletions: 178, files: 11 },
    }),
  },
  {
    refNumber: 133,
    title: "Patch CVE-2026-1234 in JSON parser dependency",
    classification: "security",
    branchName: "seed/pr-133-cve-2026-1234-patch",
    labels: ["security", "critical"],
    milestone: "Sprint 12",
    assignee: "chrism",
    additions: 23,
    deletions: 12,
    changedFiles: 2,
    autoMerge: true,
    body: prBody({
      issueRef: 133,
      classification: "Security",
      summary:
        "Patches CVE-2026-1234 in the JSON parser dependency by upgrading to the fixed version and updating lockfile.",
      businessContext:
        "Critical security patch addressing a known vulnerability. Required for SOC 2 compliance.",
      stakeholders: ["Security Team"],
      goalMapping: [],
      changes: { additions: 23, deletions: 12, files: 2 },
    }),
  },
  {
    refNumber: 130,
    title: "Update API docs for new v3 endpoints",
    classification: "documentation",
    branchName: "seed/pr-130-api-v3-docs",
    labels: ["documentation"],
    milestone: "Sprint 12",
    assignee: "mayaj",
    additions: 456,
    deletions: 12,
    changedFiles: 6,
    autoMerge: true,
    body: prBody({
      issueRef: 130,
      classification: "Documentation",
      summary:
        "Comprehensive API documentation for all new v3 REST endpoints including auth, rate limits, pagination, and code examples.",
      businessContext:
        "Documentation for the new API version that partners are waiting for. Improves developer onboarding experience.",
      stakeholders: [],
      goalMapping: ["Increase Developer Velocity by 20% [Engineering]"],
      changes: { additions: 456, deletions: 12, files: 6 },
    }),
  },
];
