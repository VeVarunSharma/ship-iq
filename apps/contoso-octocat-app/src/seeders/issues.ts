/**
 * Issues Seeder — creates GitHub issues in the target repository
 */

import { getOctokit } from "../client.js";
import { SEED_ISSUES } from "../seed-data.js";
import { resolveMilestoneNumber } from "./milestones.js";
import * as log from "../logger.js";
import type { SeedConfig, SeederResult } from "../types.js";

export async function seedIssues(config: SeedConfig): Promise<SeederResult[]> {
  const octokit = getOctokit();
  const results: SeederResult[] = [];

  log.header("Seeding Issues");
  log.info(`Target: ${config.owner}/${config.repo}`);
  log.info(`Issues to seed: ${SEED_ISSUES.length}`);

  // Check for existing issues by title to avoid duplicates
  const { data: existingIssues } = await octokit.rest.issues.listForRepo({
    owner: config.owner,
    repo: config.repo,
    state: "all",
    per_page: 100,
  });

  const existingByTitle = new Map(
    existingIssues
      .filter((i) => !i.pull_request) // Exclude PRs from issue list
      .map((i) => [i.title, i]),
  );

  // Build milestone number cache
  const milestoneCache = new Map<string, number>();

  for (const issue of SEED_ISSUES) {
    if (config.dryRun) {
      const exists = existingByTitle.has(issue.title);
      log.dryRun(
        `Would ${exists ? "skip (exists)" : "create"} issue: "${issue.title}" [${issue.classification}]`,
      );
      results.push({
        type: "issue",
        name: `#${issue.refNumber} ${issue.title}`,
        action: "skipped",
      });
      continue;
    }

    // Skip if issue with same title already exists
    const existingIssue = existingByTitle.get(issue.title);
    if (existingIssue) {
      log.warn(`Issue "${issue.title}" already exists (#${existingIssue.number}) — skipping`);
      results.push({
        type: "issue",
        name: `#${existingIssue.number} ${issue.title}`,
        action: "skipped",
        url: existingIssue.html_url,
      });
      continue;
    }

    // Resolve milestone number
    let milestoneNumber: number | undefined;
    if (issue.milestone) {
      if (milestoneCache.has(issue.milestone)) {
        milestoneNumber = milestoneCache.get(issue.milestone);
      } else {
        milestoneNumber = await resolveMilestoneNumber(config, issue.milestone);
        if (milestoneNumber !== undefined) {
          milestoneCache.set(issue.milestone, milestoneNumber);
        } else {
          log.warn(`Milestone "${issue.milestone}" not found — creating issue without it`);
        }
      }
    }

    try {
      const { data } = await octokit.rest.issues.create({
        owner: config.owner,
        repo: config.repo,
        title: issue.title,
        body: issue.body,
        labels: issue.labels,
        milestone: milestoneNumber,
        assignees: issue.assignee ? [issue.assignee] : undefined,
      });

      log.success(`Created issue #${data.number}: "${issue.title}"`);
      log.verbose(`URL: ${data.html_url}`);
      results.push({
        type: "issue",
        name: `#${data.number} ${issue.title}`,
        action: "created",
        url: data.html_url,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      log.error(`Failed to create issue "${issue.title}": ${message}`);
      results.push({
        type: "issue",
        name: `#${issue.refNumber} ${issue.title}`,
        action: "failed",
        error: message,
      });
    }
  }

  log.printResults(results);
  return results;
}
