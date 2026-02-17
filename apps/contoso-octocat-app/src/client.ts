/**
 * GitHub client factory for the Contoso Octocat App
 */

import { Octokit } from "@octokit/rest";
import type { SeedConfig } from "./types.js";

let octokitInstance: Octokit | null = null;

export function getOctokit(): Octokit {
  if (!octokitInstance) {
    const token = process.env.GITHUB_TOKEN;
    if (!token) {
      throw new Error(
        "GITHUB_TOKEN environment variable is required. Set it in .env or export it.",
      );
    }
    octokitInstance = new Octokit({ auth: token });
  }
  return octokitInstance;
}

export function parseRepo(repoString: string): { owner: string; repo: string } {
  const parts = repoString.split("/");
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    throw new Error(
      `Invalid repo format "${repoString}". Expected "owner/repo" (e.g., "VeVarunSharma/contoso-platform-demo").`,
    );
  }
  return { owner: parts[0], repo: parts[1] };
}

export function getConfig(options: {
  repo?: string;
  dryRun?: boolean;
  verbose?: boolean;
}): SeedConfig {
  const repoString =
    options.repo || process.env.GITHUB_TARGET_REPO || "";
  if (!repoString) {
    throw new Error(
      "Target repo is required. Pass --repo owner/repo or set GITHUB_TARGET_REPO in .env",
    );
  }
  const { owner, repo } = parseRepo(repoString);
  return {
    owner,
    repo,
    dryRun: options.dryRun ?? process.env.DRY_RUN === "true",
    verbose: options.verbose ?? false,
  };
}
