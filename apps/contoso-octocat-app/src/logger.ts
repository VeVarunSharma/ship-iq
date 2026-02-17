/**
 * Logger utility for the Contoso Octocat App
 */

import chalk from "chalk";
import type { SeederResult } from "./types.js";

let verboseMode = false;

export function setVerbose(v: boolean): void {
  verboseMode = v;
}

export function log(message: string): void {
  console.log(message);
}

export function info(message: string): void {
  console.log(chalk.blue("ℹ"), message);
}

export function success(message: string): void {
  console.log(chalk.green("✓"), message);
}

export function warn(message: string): void {
  console.log(chalk.yellow("⚠"), message);
}

export function error(message: string): void {
  console.log(chalk.red("✗"), message);
}

export function verbose(message: string): void {
  if (verboseMode) {
    console.log(chalk.gray("  →"), chalk.gray(message));
  }
}

export function dryRun(message: string): void {
  console.log(chalk.cyan("[DRY RUN]"), message);
}

export function header(title: string): void {
  console.log();
  console.log(chalk.bold.underline(title));
  console.log();
}

export function printResults(results: SeederResult[]): void {
  const created = results.filter((r) => r.action === "created");
  const updated = results.filter((r) => r.action === "updated");
  const skipped = results.filter((r) => r.action === "skipped");
  const failed = results.filter((r) => r.action === "failed");

  console.log();
  console.log(chalk.bold("Summary:"));
  if (created.length > 0)
    console.log(chalk.green(`  ✓ Created: ${created.length}`));
  if (updated.length > 0)
    console.log(chalk.blue(`  ↻ Updated: ${updated.length}`));
  if (skipped.length > 0)
    console.log(chalk.yellow(`  ○ Skipped: ${skipped.length}`));
  if (failed.length > 0)
    console.log(chalk.red(`  ✗ Failed:  ${failed.length}`));

  for (const f of failed) {
    console.log(chalk.red(`    - ${f.name}: ${f.error}`));
  }
}
