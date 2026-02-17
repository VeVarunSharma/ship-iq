/**
 * PR Enrichment prompt template
 */

import type { GitHubPullRequest } from "@/types/github";

export function buildPREnrichmentPrompt(
  pr: GitHubPullRequest,
  diff?: string,
): string {
  const diffSection = diff
    ? `\n## Diff (truncated to first 3000 chars)\n\`\`\`\n${diff.slice(0, 3000)}\n\`\`\``
    : "";

  return `Analyze this pull request and provide:
1. A classification (one of: feature, bug-fix, tech-debt, security, infrastructure, documentation)
2. A concise technical summary (1-2 sentences)
3. Key topics/features this PR relates to (for Work IQ querying)
4. Potential business impact (who might care about this change and why)

## Pull Request Details
- **Title:** ${pr.title}
- **Number:** #${pr.number}
- **Author:** ${pr.author.login}
- **Repository:** ${pr.repo}
- **Status:** ${pr.merged ? "Merged" : pr.state}
- **Labels:** ${pr.labels.map((l) => l.name).join(", ") || "None"}
- **Milestone:** ${pr.milestone?.title || "None"}
- **Changes:** +${pr.additions} / -${pr.deletions} across ${pr.changedFiles} files

## Description
${pr.body || "_No description provided._"}
${diffSection}

Respond in this exact JSON format:
{
  "classification": "feature|bug-fix|tech-debt|security|infrastructure|documentation",
  "technicalSummary": "1-2 sentence technical summary",
  "topics": ["topic1", "topic2"],
  "businessImpact": "1-2 sentence business impact assessment",
  "workiqQueries": ["natural language query 1 for Work IQ", "query 2"]
}`;
}
