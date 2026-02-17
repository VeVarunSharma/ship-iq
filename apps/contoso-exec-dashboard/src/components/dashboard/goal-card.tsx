"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { ProgressRing } from "@/components/dashboard/progress-ring";
import type { GoalProgress } from "@/types/goals";

interface GoalCardProps {
  goal: GoalProgress;
}

export function GoalCard({ goal }: GoalCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <CardTitle className="text-lg">{goal.title}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{goal.category}</span>
              <span>·</span>
              <span>
                Target: {new Date(goal.targetDate).toLocaleDateString()}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={goal.status} />
            <ProgressRing progress={goal.progress} size={56} strokeWidth={6} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Progress value={goal.progress} className="h-2" />

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Pull Requests</p>
            <p className="font-medium">
              {goal.linkedPRs.merged} merged · {goal.linkedPRs.open} open ·{" "}
              {goal.linkedPRs.inReview} in review
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Issues</p>
            <p className="font-medium">
              {goal.linkedIssues.closed} closed · {goal.linkedIssues.open} open
            </p>
          </div>
        </div>

        {goal.businessContext.summary && (
          <div className="rounded-md bg-muted/50 p-3 text-sm">
            <p className="font-medium text-muted-foreground mb-1">
              Business Context
            </p>
            <p>{goal.businessContext.summary}</p>
          </div>
        )}

        {goal.businessContext.recentStakeholderActivity.length > 0 && (
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">
              Recent Stakeholder Activity
            </p>
            {goal.businessContext.recentStakeholderActivity.map(
              (activity, i) => (
                <p key={i} className="text-xs text-muted-foreground">
                  • {activity}
                </p>
              ),
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
