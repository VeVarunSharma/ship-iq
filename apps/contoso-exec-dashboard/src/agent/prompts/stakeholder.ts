/**
 * Stakeholder routing prompt template
 */

import type { GitHubPullRequest } from "@/types/github";
import type { WorkIQPerson } from "@/types/workiq";

export function buildStakeholderRoutingPrompt(
  pr: GitHubPullRequest,
  candidates: WorkIQPerson[],
  reason: string,
): string {
  const candidateList = candidates
    .map(
      (p) =>
        `- ${p.displayName} (${p.jobTitle || "Unknown role"}, ${p.department || "Unknown dept"}) — Recent: ${(p.recentActivity || []).join("; ")}`,
    )
    .join("\n");

  return `A pull request needs business stakeholder input. Determine the best person to route this to and draft a context-rich message.

## Pull Request
- **Title:** ${pr.title}
- **Number:** #${pr.number}
- **Repository:** ${pr.repo}
- **Author:** ${pr.author.login}
- **Labels:** ${pr.labels.map((l) => l.name).join(", ") || "None"}

## Why Routing Is Needed
${reason}

## Candidate Stakeholders (from Work IQ)
${candidateList || "_No candidates found._"}

## Instructions
1. Select the most relevant stakeholder based on their recent activity and role
2. Draft a concise, context-rich message explaining:
   - What the engineering change is (in business terms)
   - Why their input is needed
   - What decision needs to be made
   - Suggested response deadline
3. If no good candidate exists, say so

Respond in JSON:
{
  "selectedStakeholder": {
    "name": "Person Name",
    "email": "email@company.com",
    "reason": "Why this person was selected"
  },
  "message": "Draft message to send to the stakeholder",
  "urgency": "high|medium|low",
  "suggestedDeadline": "YYYY-MM-DD"
}`;
}
