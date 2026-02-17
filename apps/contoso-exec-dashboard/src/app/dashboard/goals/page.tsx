"use client";

import { useState } from "react";
import { GoalCard } from "@/components/dashboard/goal-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { GoalProgress, GoalStatus } from "@/types/goals";

// Demo data — in production, fetched from /api/goals
const demoGoals: GoalProgress[] = [
  {
    goalId: "reduce-churn",
    title: "Reduce Customer Churn by 5%",
    category: "Revenue",
    targetDate: "2026-03-31",
    status: "on-track",
    progress: 62,
    linkedPRs: { total: 12, merged: 8, open: 3, inReview: 1 },
    linkedIssues: { total: 18, closed: 11, open: 7 },
    businessContext: {
      summary:
        "VP of Product Sarah Chen confirmed this is the #1 priority for Q1. Customer advisory board highlighted checkout reliability and payment retry as key levers.",
      recentStakeholderActivity: [
        "Sarah Chen: Sent email about payment reliability update",
        "Jordan Lee: Escalated Acme Corp request for checkout improvements",
        "Priya Patel: Requested weekly progress updates in leadership sync",
      ],
      relatedConversations: 8,
    },
    lastUpdated: new Date().toISOString(),
  },
  {
    goalId: "platform-reliability",
    title: "Achieve 99.95% Platform Uptime",
    category: "Reliability",
    targetDate: "2026-06-30",
    status: "at-risk",
    progress: 45,
    linkedPRs: { total: 9, merged: 4, open: 4, inReview: 1 },
    linkedIssues: { total: 15, closed: 7, open: 8 },
    businessContext: {
      summary:
        "Current uptime is 99.89%. The SRE team has identified 3 critical infrastructure improvements needed. CTO is monitoring this closely.",
      recentStakeholderActivity: [
        "Priya Patel: Attended incident review meeting",
        "Chris Martinez: Upgraded monitoring to OpenTelemetry v2",
      ],
      relatedConversations: 5,
    },
    lastUpdated: new Date().toISOString(),
  },
  {
    goalId: "dev-velocity",
    title: "Increase Developer Velocity by 20%",
    category: "Engineering",
    targetDate: "2026-06-30",
    status: "on-track",
    progress: 28,
    linkedPRs: { total: 6, merged: 2, open: 3, inReview: 1 },
    linkedIssues: { total: 10, closed: 3, open: 7 },
    businessContext: {
      summary:
        "CI/CD pipeline improvements have reduced build times by 35%. Next focus: reducing PR review turnaround time.",
      recentStakeholderActivity: [
        "Alex Rivera: Leading developer experience improvements",
      ],
      relatedConversations: 3,
    },
    lastUpdated: new Date().toISOString(),
  },
];

export default function GoalsPage() {
  const [filter, setFilter] = useState<GoalStatus | "all">("all");

  const filteredGoals =
    filter === "all" ? demoGoals : demoGoals.filter((g) => g.status === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Goals & OKR Progress
        </h1>
        <p className="text-muted-foreground mt-1">
          Track engineering progress against business objectives with
          organizational context from Work IQ.
        </p>
      </div>

      <Tabs
        defaultValue="all"
        onValueChange={(v) => setFilter(v as GoalStatus | "all")}
      >
        <TabsList>
          <TabsTrigger value="all">All ({demoGoals.length})</TabsTrigger>
          <TabsTrigger value="on-track">On Track</TabsTrigger>
          <TabsTrigger value="at-risk">At Risk</TabsTrigger>
          <TabsTrigger value="blocked">Blocked</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="mt-4">
          <div className="grid gap-4">
            {filteredGoals.map((goal) => (
              <GoalCard key={goal.goalId} goal={goal} />
            ))}
            {filteredGoals.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                No goals matching this filter.
              </p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
