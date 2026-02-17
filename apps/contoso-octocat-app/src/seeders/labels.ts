/**
 * Labels Seeder — creates/updates GitHub labels in the target repository
 */

import { getOctokit } from "../client.js";
import { SEED_LABELS } from "../seed-data.js";
import * as log from "../logger.js";
import type { SeedConfig, SeederResult } from "../types.js";

export async function seedLabels(config: SeedConfig): Promise<SeederResult[]> {
  const octokit = getOctokit();
  const results: SeederResult[] = [];

  log.header("Seeding Labels");
  log.info(`Target: ${config.owner}/${config.repo}`);
  log.info(`Labels to seed: ${SEED_LABELS.length}`);

  for (const label of SEED_LABELS) {
    if (config.dryRun) {
      log.dryRun(`Would create/update label: "${label.name}" (#${label.color})`);
      results.push({ type: "label", name: label.name, action: "skipped" });
      continue;
    }

    try {
      // Try to update existing label first
      await octokit.rest.issues.updateLabel({
        owner: config.owner,
        repo: config.repo,
        name: label.name,
        color: label.color,
        description: label.description,
      });

      log.success(`Updated label: "${label.name}"`);
      results.push({ type: "label", name: label.name, action: "updated" });
    } catch {
      // Label doesn't exist — create it
      try {
        const { data } = await octokit.rest.issues.createLabel({
          owner: config.owner,
          repo: config.repo,
          name: label.name,
          color: label.color,
          description: label.description,
        });

        log.success(`Created label: "${label.name}"`);
        log.verbose(`URL: ${data.url}`);
        results.push({
          type: "label",
          name: label.name,
          action: "created",
          url: data.url,
        });
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        log.error(`Failed to create label "${label.name}": ${message}`);
        results.push({
          type: "label",
          name: label.name,
          action: "failed",
          error: message,
        });
      }
    }
  }

  log.printResults(results);
  return results;
}
