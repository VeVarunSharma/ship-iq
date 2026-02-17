#!/usr/bin/env node

/**
 * Contoso Octocat App — CLI Entry Point
 *
 * GitHub repo seeder that hydrates a target repository with realistic
 * engineering artifacts for ShipIQ demos. Creates labels, milestones,
 * issues, and pull requests that match the executive dashboard's mock data.
 */

import { Command } from "commander";
import chalk from "chalk";
import { getConfig, getOctokit } from "./client.js";
import { setVerbose } from "./logger.js";
import * as log from "./logger.js";
import {
  seedLabels,
  seedMilestones,
  seedIssues,
  seedPullRequests,
} from "./seeders/index.js";
import {
  SEED_LABELS,
  SEED_MILESTONES,
  SEED_ISSUES,
  SEED_PULL_REQUESTS,
} from "./seed-data.js";

// Load .env file if available
try {
  const { readFileSync } = await import("fs");
  const { resolve } = await import("path");
  const envPath = resolve(import.meta.dirname ?? ".", ".env");
  const envContent = readFileSync(envPath, "utf-8");
  for (const line of envContent.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.substring(0, eqIndex).trim();
    const value = trimmed.substring(eqIndex + 1).trim();
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
} catch {
  // No .env file — that's fine, rely on environment variables
}

const program = new Command();

program
  .name("contoso-octocat")
  .description(
    "GitHub repo seeder for ShipIQ demos — hydrates a target repo with Contoso engineering artifacts",
  )
  .version("0.1.0");

// ──────────────────────────────────────────────
// seed command group
// ──────────────────────────────────────────────

const seed = program
  .command("seed")
  .description("Seed GitHub artifacts into the target repository");

seed
  .command("all")
  .description("Seed all artifacts: labels → milestones → issues → PRs")
  .option("-r, --repo <owner/repo>", "Target GitHub repository")
  .option("-d, --dry-run", "Preview actions without making API calls")
  .option("-v, --verbose", "Show detailed output")
  .action(async (options) => {
    try {
      const config = getConfig(options);
      setVerbose(config.verbose);

      console.log();
      console.log(
        chalk.bold.magenta("🐙 Contoso Octocat App — Full Seed Pipeline"),
      );
      console.log(
        chalk.gray(`   Target: ${config.owner}/${config.repo}`),
      );
      if (config.dryRun) {
        console.log(chalk.cyan("   Mode: DRY RUN (no changes will be made)"));
      }

      await seedLabels(config);
      await seedMilestones(config);
      await seedIssues(config);
      await seedPullRequests(config);

      console.log();
      log.success(chalk.bold("Seed pipeline complete!"));
    } catch (err) {
      log.error(err instanceof Error ? err.message : String(err));
      process.exit(1);
    }
  });

seed
  .command("labels")
  .description("Seed only labels")
  .option("-r, --repo <owner/repo>", "Target GitHub repository")
  .option("-d, --dry-run", "Preview actions without making API calls")
  .option("-v, --verbose", "Show detailed output")
  .action(async (options) => {
    try {
      const config = getConfig(options);
      setVerbose(config.verbose);
      await seedLabels(config);
    } catch (err) {
      log.error(err instanceof Error ? err.message : String(err));
      process.exit(1);
    }
  });

seed
  .command("milestones")
  .description("Seed only milestones")
  .option("-r, --repo <owner/repo>", "Target GitHub repository")
  .option("-d, --dry-run", "Preview actions without making API calls")
  .option("-v, --verbose", "Show detailed output")
  .action(async (options) => {
    try {
      const config = getConfig(options);
      setVerbose(config.verbose);
      await seedMilestones(config);
    } catch (err) {
      log.error(err instanceof Error ? err.message : String(err));
      process.exit(1);
    }
  });

seed
  .command("issues")
  .description("Seed only issues")
  .option("-r, --repo <owner/repo>", "Target GitHub repository")
  .option("-d, --dry-run", "Preview actions without making API calls")
  .option("-v, --verbose", "Show detailed output")
  .action(async (options) => {
    try {
      const config = getConfig(options);
      setVerbose(config.verbose);
      await seedIssues(config);
    } catch (err) {
      log.error(err instanceof Error ? err.message : String(err));
      process.exit(1);
    }
  });

seed
  .command("prs")
  .description("Seed only pull requests (creates branches, commits, and PRs)")
  .option("-r, --repo <owner/repo>", "Target GitHub repository")
  .option("-d, --dry-run", "Preview actions without making API calls")
  .option("-v, --verbose", "Show detailed output")
  .action(async (options) => {
    try {
      const config = getConfig(options);
      setVerbose(config.verbose);
      await seedPullRequests(config);
    } catch (err) {
      log.error(err instanceof Error ? err.message : String(err));
      process.exit(1);
    }
  });

// ──────────────────────────────────────────────
// clean command
// ──────────────────────────────────────────────

program
  .command("clean")
  .description("Clean up seeded artifacts from the target repository")
  .option("-r, --repo <owner/repo>", "Target GitHub repository")
  .option("-d, --dry-run", "Preview actions without making changes")
  .option("-v, --verbose", "Show detailed output")
  .action(async (options) => {
    try {
      const config = getConfig(options);
      setVerbose(config.verbose);
      const octokit = getOctokit();

      console.log();
      console.log(chalk.bold.red("🧹 Cleaning seeded artifacts"));
      console.log(chalk.gray(`   Target: ${config.owner}/${config.repo}`));

      // Close seeded issues (those with seed marker in body)
      log.header("Closing Seeded Issues");
      const { data: issues } = await octokit.rest.issues.listForRepo({
        owner: config.owner,
        repo: config.repo,
        state: "open",
        per_page: 100,
      });

      for (const issue of issues) {
        if (
          issue.body?.includes("Contoso Octocat App") &&
          !issue.pull_request
        ) {
          if (config.dryRun) {
            log.dryRun(`Would close issue #${issue.number}: "${issue.title}"`);
          } else {
            await octokit.rest.issues.update({
              owner: config.owner,
              repo: config.repo,
              issue_number: issue.number,
              state: "closed",
              state_reason: "not_planned",
            });
            log.success(`Closed issue #${issue.number}: "${issue.title}"`);
          }
        }
      }

      // Delete seed branches
      log.header("Deleting Seed Branches");
      const { data: refs } = await octokit.rest.git.listMatchingRefs({
        owner: config.owner,
        repo: config.repo,
        ref: "heads/seed/",
      });

      for (const ref of refs) {
        const branchName = ref.ref.replace("refs/heads/", "");
        if (config.dryRun) {
          log.dryRun(`Would delete branch: ${branchName}`);
        } else {
          try {
            await octokit.rest.git.deleteRef({
              owner: config.owner,
              repo: config.repo,
              ref: `heads/${branchName}`,
            });
            log.success(`Deleted branch: ${branchName}`);
          } catch {
            log.warn(`Could not delete branch: ${branchName}`);
          }
        }
      }

      console.log();
      log.success(chalk.bold("Cleanup complete!"));
    } catch (err) {
      log.error(err instanceof Error ? err.message : String(err));
      process.exit(1);
    }
  });

// ──────────────────────────────────────────────
// status command
// ──────────────────────────────────────────────

program
  .command("status")
  .description("Show seeding status for the target repository")
  .option("-r, --repo <owner/repo>", "Target GitHub repository")
  .action(async (options) => {
    try {
      const config = getConfig(options);
      const octokit = getOctokit();

      console.log();
      console.log(chalk.bold("📊 Seed Status"));
      console.log(chalk.gray(`   Target: ${config.owner}/${config.repo}`));
      console.log();

      // Check labels
      const { data: labels } = await octokit.rest.issues.listLabelsForRepo({
        owner: config.owner,
        repo: config.repo,
        per_page: 100,
      });
      const seedLabelNames = new Set(SEED_LABELS.map((l) => l.name));
      const foundLabels = labels.filter((l) => seedLabelNames.has(l.name));
      console.log(
        `  Labels:     ${chalk.bold(`${foundLabels.length}/${SEED_LABELS.length}`)} seeded`,
      );

      // Check milestones
      const { data: milestones } = await octokit.rest.issues.listMilestones({
        owner: config.owner,
        repo: config.repo,
        state: "all",
        per_page: 100,
      });
      const seedMilestoneNames = new Set(SEED_MILESTONES.map((m) => m.title));
      const foundMilestones = milestones.filter((m) =>
        seedMilestoneNames.has(m.title),
      );
      console.log(
        `  Milestones: ${chalk.bold(`${foundMilestones.length}/${SEED_MILESTONES.length}`)} seeded`,
      );

      // Check issues
      const { data: issues } = await octokit.rest.issues.listForRepo({
        owner: config.owner,
        repo: config.repo,
        state: "all",
        per_page: 100,
      });
      const seededIssues = issues.filter(
        (i) =>
          i.body?.includes("Contoso Octocat App") && !i.pull_request,
      );
      console.log(
        `  Issues:     ${chalk.bold(`${seededIssues.length}/${SEED_ISSUES.length}`)} seeded`,
      );

      // Check PRs
      const { data: prs } = await octokit.rest.pulls.list({
        owner: config.owner,
        repo: config.repo,
        state: "all",
        per_page: 100,
      });
      const seededPRs = prs.filter((p) =>
        p.body?.includes("Contoso Octocat App"),
      );
      console.log(
        `  PRs:        ${chalk.bold(`${seededPRs.length}/${SEED_PULL_REQUESTS.length}`)} seeded`,
      );

      // Check seed branches
      const { data: seedBranches } = await octokit.rest.git.listMatchingRefs({
        owner: config.owner,
        repo: config.repo,
        ref: "heads/seed/",
      });
      console.log(
        `  Branches:   ${chalk.bold(String(seedBranches.length))} seed branches`,
      );

      console.log();
    } catch (err) {
      log.error(err instanceof Error ? err.message : String(err));
      process.exit(1);
    }
  });

program.parse();
