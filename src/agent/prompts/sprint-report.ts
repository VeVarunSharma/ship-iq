/**
 * Sprint Report prompt template
 */

import type { GitHubPullRequest, GitHubIssue } from "@/types/github";

export function buildSprintReportPrompt(
  prs: GitHubPullRequest[],
  issues: GitHubIssue[],
  repo: string,
  days: number,
): string {
  const prSummaries = prs
    .map(
      (pr) =>
        `- PR #${pr.number}: "${pr.title}" by ${pr.author.login} (labels: ${pr.labels.map((l) => l.name).join(", ") || "none"}, +${pr.additions}/-${pr.deletions})`,
    )
    .join("\n");

  const issueSummaries = issues
    .map(
      (issue) =>
        `- Issue #${issue.number}: "${issue.title}" (labels: ${issue.labels.map((l) => l.name).join(", ") || "none"})`,
    )
    .join("\n");

  return `Generate a sprint intelligence report for business stakeholders.

## Context
- **Repository:** ${repo}
- **Time Period:** Last ${days} days
- **Merged PRs:** ${prs.length}
- **Closed Issues:** ${issues.length}

## Merged Pull Requests
${prSummaries || "_No merged PRs in this period._"}

## Closed Issues
${issueSummaries || "_No closed issues in this period._"}

## Instructions
1. Classify each PR: feature, bug-fix, tech-debt, security, infrastructure, documentation
2. Write an executive summary (2-3 sentences, business language, no jargon)
3. Group items by business value category
4. Identify cross-team collaboration signals
5. Suggest what stakeholders should know about next

Respond in this JSON format:
{
  "executiveSummary": "2-3 sentence executive summary",
  "classifiedItems": [
    {
      "prNumber": 123,
      "title": "PR title",
      "classification": "feature",
      "businessContext": "Why this matters to the business",
      "topics": ["topic1"]
    }
  ],
  "crossTeamSignals": ["signal 1", "signal 2"],
  "whatsNext": ["upcoming item 1", "upcoming item 2"],
  "workiqQueries": ["query for Work IQ context"]
}`;
}
