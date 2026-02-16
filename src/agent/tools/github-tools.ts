/**
 * GitHub Tools for ShipIQ Agent
 * Provides tool definitions for GitHub operations
 */

import { GitHubClient, parseRepoString } from "@/lib/github-client";
import type { GitHubPullRequest, GitHubIssue } from "@/types/github";

const client = new GitHubClient();

export interface ToolDefinition {
  name: string;
  description: string;
  parameters: Record<
    string,
    { type: string; description: string; required?: boolean }
  >;
  handler: (params: Record<string, unknown>) => Promise<unknown>;
}

export const fetchPRTool: ToolDefinition = {
  name: "fetch_pull_request",
  description:
    "Fetch details of a specific pull request from GitHub, including title, description, author, labels, and change stats",
  parameters: {
    repo: {
      type: "string",
      description: "Repository in owner/repo format",
      required: true,
    },
    pr_number: {
      type: "number",
      description: "Pull request number",
      required: true,
    },
  },
  handler: async (params): Promise<GitHubPullRequest> => {
    const { owner, repo } = parseRepoString(params.repo as string);
    return client.getPullRequest(owner, repo, params.pr_number as number);
  },
};

export const fetchPRDiffTool: ToolDefinition = {
  name: "fetch_pr_diff",
  description: "Fetch the diff/patch content of a pull request",
  parameters: {
    repo: {
      type: "string",
      description: "Repository in owner/repo format",
      required: true,
    },
    pr_number: {
      type: "number",
      description: "Pull request number",
      required: true,
    },
  },
  handler: async (params): Promise<string> => {
    const { owner, repo } = parseRepoString(params.repo as string);
    return client.getPullRequestDiff(owner, repo, params.pr_number as number);
  },
};

export const listMergedPRsTool: ToolDefinition = {
  name: "list_merged_prs",
  description: "List all pull requests merged in a given time window",
  parameters: {
    repo: {
      type: "string",
      description: "Repository in owner/repo format",
      required: true,
    },
    since: {
      type: "string",
      description: "ISO date string for start of window",
      required: true,
    },
    until: { type: "string", description: "ISO date string for end of window" },
  },
  handler: async (params): Promise<GitHubPullRequest[]> => {
    const { owner, repo } = parseRepoString(params.repo as string);
    return client.listMergedPRs(
      owner,
      repo,
      params.since as string,
      params.until as string | undefined,
    );
  },
};

export const listClosedIssuesTool: ToolDefinition = {
  name: "list_closed_issues",
  description: "List all issues closed since a given date",
  parameters: {
    repo: {
      type: "string",
      description: "Repository in owner/repo format",
      required: true,
    },
    since: {
      type: "string",
      description: "ISO date string for start of window",
      required: true,
    },
  },
  handler: async (params): Promise<GitHubIssue[]> => {
    const { owner, repo } = parseRepoString(params.repo as string);
    return client.listClosedIssues(owner, repo, params.since as string);
  },
};

export const getIssueTool: ToolDefinition = {
  name: "get_issue",
  description: "Fetch details of a specific issue from GitHub",
  parameters: {
    repo: {
      type: "string",
      description: "Repository in owner/repo format",
      required: true,
    },
    issue_number: {
      type: "number",
      description: "Issue number",
      required: true,
    },
  },
  handler: async (params): Promise<GitHubIssue> => {
    const { owner, repo } = parseRepoString(params.repo as string);
    return client.getIssue(owner, repo, params.issue_number as number);
  },
};

export const allGitHubTools: ToolDefinition[] = [
  fetchPRTool,
  fetchPRDiffTool,
  listMergedPRsTool,
  listClosedIssuesTool,
  getIssueTool,
];
