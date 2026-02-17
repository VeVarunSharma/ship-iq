"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { EnrichedPR, PRClassification } from "@/types/github";
import { GitPullRequest, User, Target, MessageSquare } from "lucide-react";

interface PRActivityCardProps {
  pr: EnrichedPR;
}

const classificationConfig: Record<
  PRClassification,
  { label: string; color: string }
> = {
  feature: {
    label: "Feature",
    color: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  },
  "bug-fix": {
    label: "Bug Fix",
    color: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  },
  "tech-debt": {
    label: "Tech Debt",
    color: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  },
  security: {
    label: "Security",
    color: "bg-red-500/15 text-red-600 dark:text-red-400",
  },
  infrastructure: {
    label: "Infra",
    color: "bg-purple-500/15 text-purple-600 dark:text-purple-400",
  },
  documentation: {
    label: "Docs",
    color: "bg-gray-500/15 text-gray-600 dark:text-gray-400",
  },
};

export function PRActivityCard({ pr }: PRActivityCardProps) {
  const config = classificationConfig[pr.classification];

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="mt-1">
            <GitPullRequest className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <a
                  href={pr.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:underline"
                >
                  {pr.title}
                </a>
                <p className="text-xs text-muted-foreground">
                  #{pr.number} · {pr.repo}
                </p>
              </div>
              <Badge className={config.color}>{config.label}</Badge>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <User className="h-3 w-3" />
                {pr.author.login}
              </span>
              <span>
                +{pr.additions} / -{pr.deletions}
              </span>
              {pr.mergedAt && (
                <span>Merged {new Date(pr.mergedAt).toLocaleDateString()}</span>
              )}
            </div>

            {pr.businessContext.summary && (
              <p className="text-sm text-muted-foreground bg-muted/50 rounded p-2">
                {pr.businessContext.summary}
              </p>
            )}

            <div className="flex flex-wrap gap-2">
              {pr.businessContext.goalMapping.map((goal, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground"
                >
                  <Target className="h-3 w-3" />
                  {goal}
                </span>
              ))}
              {pr.businessContext.stakeholders.map((stakeholder, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground"
                >
                  <MessageSquare className="h-3 w-3" />
                  {stakeholder}
                </span>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
