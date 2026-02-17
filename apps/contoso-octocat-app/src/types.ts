/**
 * Contoso Octocat App — Type definitions for seed data
 */

export interface SeedLabel {
  name: string;
  color: string;
  description: string;
}

export interface SeedMilestone {
  title: string;
  description: string;
  dueOn: string; // ISO date string
  state: "open" | "closed";
}

export interface SeedTeamMember {
  login: string;
  name: string;
  role: string;
  department: string;
}

export interface SeedIssue {
  /** Reference number (used for ordering, not the actual GH issue number) */
  refNumber: number;
  title: string;
  classification: string;
  body: string;
  labels: string[];
  milestone?: string;
  assignee?: string;
}

export interface SeedPullRequest {
  /** Reference number matching the mock dashboard data */
  refNumber: number;
  title: string;
  classification: string;
  branchName: string;
  body: string;
  labels: string[];
  milestone?: string;
  assignee?: string;
  additions: number;
  deletions: number;
  changedFiles: number;
  /** Whether to auto-merge after creation */
  autoMerge: boolean;
}

export interface SeedConfig {
  owner: string;
  repo: string;
  dryRun: boolean;
  verbose: boolean;
}

export interface SeederResult {
  type: "label" | "milestone" | "issue" | "pull-request" | "branch";
  name: string;
  action: "created" | "updated" | "skipped" | "failed";
  url?: string;
  error?: string;
}
