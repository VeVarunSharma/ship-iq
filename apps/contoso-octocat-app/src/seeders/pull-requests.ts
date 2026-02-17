/**
 * Pull Requests Seeder — creates branches, commits, and PRs in the target repository
 *
 * Strategy:
 * 1. Get the default branch SHA
 * 2. Create a seed branch for each PR
 * 3. Add a placeholder file via the Git tree/commit API
 * 4. Open a PR with the full mock body, labels, and milestone
 * 5. Optionally merge the PR to match the dashboard's "merged" state
 */

import { getOctokit } from "../client.js";
import { SEED_PULL_REQUESTS } from "../seed-data.js";
import { resolveMilestoneNumber } from "./milestones.js";
import * as log from "../logger.js";
import type { SeedConfig, SeederResult } from "../types.js";

/**
 * Generate placeholder file content that looks like a real change summary
 */
function generatePlaceholderContent(pr: (typeof SEED_PULL_REQUESTS)[number]): string {
  return `# ${pr.title}

> Seeded by Contoso Octocat App for ShipIQ demo

## Change Summary

- **Classification:** ${pr.classification}
- **Additions:** +${pr.additions}
- **Deletions:** -${pr.deletions}
- **Files Changed:** ${pr.changedFiles}
- **Branch:** ${pr.branchName}

## Description

This is a placeholder commit representing the engineering work described
in the PR body. In a real repository, this branch would contain the actual
source code changes.

---
_Ref: PR #${pr.refNumber}_
`;
}

export async function seedPullRequests(
  config: SeedConfig,
): Promise<SeederResult[]> {
  const octokit = getOctokit();
  const results: SeederResult[] = [];

  log.header("Seeding Pull Requests");
  log.info(`Target: ${config.owner}/${config.repo}`);
  log.info(`PRs to seed: ${SEED_PULL_REQUESTS.length}`);

  // Get default branch and its latest commit SHA
  const { data: repoData } = await octokit.rest.repos.get({
    owner: config.owner,
    repo: config.repo,
  });
  const defaultBranch = repoData.default_branch;

  const { data: refData } = await octokit.rest.git.getRef({
    owner: config.owner,
    repo: config.repo,
    ref: `heads/${defaultBranch}`,
  });
  const baseSha = refData.object.sha;

  log.info(`Default branch: ${defaultBranch} (${baseSha.substring(0, 7)})`);

  // Check for existing PRs by title
  const { data: existingPRs } = await octokit.rest.pulls.list({
    owner: config.owner,
    repo: config.repo,
    state: "all",
    per_page: 100,
  });
  const existingByTitle = new Map(existingPRs.map((p) => [p.title, p]));

  // Build milestone number cache
  const milestoneCache = new Map<string, number>();

  for (const pr of SEED_PULL_REQUESTS) {
    if (config.dryRun) {
      const exists = existingByTitle.has(pr.title);
      log.dryRun(
        `Would ${exists ? "skip (exists)" : "create"} PR: "${pr.title}" [${pr.classification}]`,
      );
      if (!exists) {
        log.dryRun(`  Branch: ${pr.branchName}`);
        log.dryRun(`  Auto-merge: ${pr.autoMerge}`);
      }
      results.push({
        type: "pull-request",
        name: `${pr.title}`,
        action: "skipped",
      });
      continue;
    }

    // Skip if PR with same title already exists
    const existingPR = existingByTitle.get(pr.title);
    if (existingPR) {
      log.warn(
        `PR "${pr.title}" already exists (#${existingPR.number}) — skipping`,
      );
      results.push({
        type: "pull-request",
        name: `#${existingPR.number} ${pr.title}`,
        action: "skipped",
        url: existingPR.html_url,
      });
      continue;
    }

    try {
      // Step 1: Check if branch exists, if not create it
      let branchExists = false;
      try {
        await octokit.rest.git.getRef({
          owner: config.owner,
          repo: config.repo,
          ref: `heads/${pr.branchName}`,
        });
        branchExists = true;
        log.verbose(`Branch "${pr.branchName}" already exists`);
      } catch {
        // Branch doesn't exist — create it
      }

      if (!branchExists) {
        await octokit.rest.git.createRef({
          owner: config.owner,
          repo: config.repo,
          ref: `refs/heads/${pr.branchName}`,
          sha: baseSha,
        });
        log.verbose(`Created branch: ${pr.branchName}`);
        results.push({
          type: "branch",
          name: pr.branchName,
          action: "created",
        });
      }

      // Step 2: Create a placeholder file via the Contents API
      const filePath = `.shipiq-seed/${pr.branchName.replace("seed/", "")}.md`;
      const content = generatePlaceholderContent(pr);

      await octokit.rest.repos.createOrUpdateFileContents({
        owner: config.owner,
        repo: config.repo,
        path: filePath,
        message: `${pr.classification}: ${pr.title}\n\nSeeded by Contoso Octocat App`,
        content: Buffer.from(content).toString("base64"),
        branch: pr.branchName,
      });
      log.verbose(`Committed placeholder file: ${filePath}`);

      // Step 3: Resolve milestone
      let milestoneNumber: number | undefined;
      if (pr.milestone) {
        if (milestoneCache.has(pr.milestone)) {
          milestoneNumber = milestoneCache.get(pr.milestone);
        } else {
          milestoneNumber = await resolveMilestoneNumber(config, pr.milestone);
          if (milestoneNumber !== undefined) {
            milestoneCache.set(pr.milestone, milestoneNumber);
          }
        }
      }

      // Step 4: Create the PR
      const { data: createdPR } = await octokit.rest.pulls.create({
        owner: config.owner,
        repo: config.repo,
        title: pr.title,
        body: pr.body,
        head: pr.branchName,
        base: defaultBranch,
      });

      // Add labels
      if (pr.labels.length > 0) {
        await octokit.rest.issues.addLabels({
          owner: config.owner,
          repo: config.repo,
          issue_number: createdPR.number,
          labels: pr.labels,
        });
      }

      // Set milestone
      if (milestoneNumber !== undefined) {
        await octokit.rest.issues.update({
          owner: config.owner,
          repo: config.repo,
          issue_number: createdPR.number,
          milestone: milestoneNumber,
        });
      }

      // Assign
      if (pr.assignee) {
        try {
          await octokit.rest.issues.addAssignees({
            owner: config.owner,
            repo: config.repo,
            issue_number: createdPR.number,
            assignees: [pr.assignee],
          });
        } catch {
          log.verbose(`Could not assign "${pr.assignee}" — user may not have access`);
        }
      }

      log.success(`Created PR #${createdPR.number}: "${pr.title}"`);

      // Step 5: Auto-merge if configured
      if (pr.autoMerge) {
        try {
          await octokit.rest.pulls.merge({
            owner: config.owner,
            repo: config.repo,
            pull_number: createdPR.number,
            merge_method: "squash",
            commit_title: `${pr.classification}: ${pr.title} (#${createdPR.number})`,
          });
          log.success(`Merged PR #${createdPR.number}`);
        } catch (mergeErr) {
          const msg =
            mergeErr instanceof Error ? mergeErr.message : String(mergeErr);
          log.warn(`Could not auto-merge PR #${createdPR.number}: ${msg}`);
        }
      }

      log.verbose(`URL: ${createdPR.html_url}`);
      results.push({
        type: "pull-request",
        name: `#${createdPR.number} ${pr.title}`,
        action: "created",
        url: createdPR.html_url,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      log.error(`Failed to create PR "${pr.title}": ${message}`);
      results.push({
        type: "pull-request",
        name: pr.title,
        action: "failed",
        error: message,
      });
    }
  }

  log.printResults(results);
  return results;
}
