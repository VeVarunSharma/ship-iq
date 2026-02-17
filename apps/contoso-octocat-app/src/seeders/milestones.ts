/**
 * Milestones Seeder — creates milestones in the target repository
 */

import { getOctokit } from "../client.js";
import { SEED_MILESTONES } from "../seed-data.js";
import * as log from "../logger.js";
import type { SeedConfig, SeederResult } from "../types.js";

export async function seedMilestones(
  config: SeedConfig,
): Promise<SeederResult[]> {
  const octokit = getOctokit();
  const results: SeederResult[] = [];

  log.header("Seeding Milestones");
  log.info(`Target: ${config.owner}/${config.repo}`);
  log.info(`Milestones to seed: ${SEED_MILESTONES.length}`);

  // Fetch existing milestones to avoid duplicates
  const { data: existing } = await octokit.rest.issues.listMilestones({
    owner: config.owner,
    repo: config.repo,
    state: "all",
    per_page: 100,
  });

  const existingByTitle = new Map(existing.map((m) => [m.title, m]));

  for (const milestone of SEED_MILESTONES) {
    if (config.dryRun) {
      const exists = existingByTitle.has(milestone.title);
      log.dryRun(
        `Would ${exists ? "skip (exists)" : "create"} milestone: "${milestone.title}"`,
      );
      results.push({
        type: "milestone",
        name: milestone.title,
        action: "skipped",
      });
      continue;
    }

    const existingMilestone = existingByTitle.get(milestone.title);
    if (existingMilestone) {
      log.warn(`Milestone "${milestone.title}" already exists — skipping`);
      results.push({
        type: "milestone",
        name: milestone.title,
        action: "skipped",
        url: existingMilestone.html_url,
      });
      continue;
    }

    try {
      const { data } = await octokit.rest.issues.createMilestone({
        owner: config.owner,
        repo: config.repo,
        title: milestone.title,
        description: milestone.description,
        due_on: milestone.dueOn,
        state: milestone.state,
      });

      log.success(`Created milestone: "${milestone.title}" (#${data.number})`);
      log.verbose(`URL: ${data.html_url}`);
      results.push({
        type: "milestone",
        name: milestone.title,
        action: "created",
        url: data.html_url,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      log.error(`Failed to create milestone "${milestone.title}": ${message}`);
      results.push({
        type: "milestone",
        name: milestone.title,
        action: "failed",
        error: message,
      });
    }
  }

  log.printResults(results);
  return results;
}

/**
 * Resolves a milestone title to its number in the target repo.
 * Returns undefined if the milestone doesn't exist.
 */
export async function resolveMilestoneNumber(
  config: SeedConfig,
  title: string,
): Promise<number | undefined> {
  const octokit = getOctokit();
  const { data: milestones } = await octokit.rest.issues.listMilestones({
    owner: config.owner,
    repo: config.repo,
    state: "all",
    per_page: 100,
  });

  const found = milestones.find((m) => m.title === title);
  return found?.number;
}
