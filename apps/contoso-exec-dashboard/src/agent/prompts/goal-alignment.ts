/**
 * Goal alignment prompt template
 */

import type { GoalConfig } from "@/types/goals";
import type { GitHubPullRequest, GitHubIssue } from "@/types/github";

export function buildGoalAlignmentPrompt(
  goals: GoalConfig[],
  prs: GitHubPullRequest[],
  issues: GitHubIssue[],
): string {
  const goalList = goals
    .map(
      (g) =>
        `- "${g.title}" [${g.category}] — Labels: ${g.githubLabels.join(", ")} | Keywords: ${g.keywords.join(", ")}`,
    )
    .join("\n");

  const prList = prs
    .map(
      (pr) =>
        `- PR #${pr.number}: "${pr.title}" (labels: ${pr.labels.map((l) => l.name).join(", ") || "none"})`,
    )
    .join("\n");

  const issueList = issues
    .map(
      (issue) =>
        `- Issue #${issue.number}: "${issue.title}" (labels: ${issue.labels.map((l) => l.name).join(", ") || "none"})`,
    )
    .join("\n");

  return `Map engineering work items to business goals/OKRs. Use both explicit label matching and semantic keyword matching.

## Configured Business Goals
${goalList}

## Recent Pull Requests
${prList || "_No PRs._"}

## Recent Issues
${issueList || "_No issues._"}

## Instructions
1. For each PR and issue, determine which goal(s) it maps to
2. Use label matching first, then fall back to keyword/semantic matching
3. Some items may map to multiple goals; some may not map to any
4. For each goal, assess progress status: on-track, at-risk, or blocked

Respond in JSON:
{
  "mappings": [
    {
      "itemType": "pr|issue",
      "itemNumber": 123,
      "goalIds": ["goal-id-1"],
      "matchType": "label|keyword|semantic",
      "confidence": 0.95
    }
  ],
  "goalStatuses": [
    {
      "goalId": "goal-id",
      "status": "on-track|at-risk|blocked",
      "reasoning": "Why this status"
    }
  ]
}`;
}
