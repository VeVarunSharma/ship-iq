/**
 * GitHub API response types for ShipIQ
 */

export type PRClassification =
  | "feature"
  | "bug-fix"
  | "tech-debt"
  | "security"
  | "infrastructure"
  | "documentation";

export interface GitHubUser {
  login: string;
  avatarUrl: string;
  name?: string;
  email?: string;
}

export interface GitHubLabel {
  name: string;
  color: string;
  description?: string;
}

export interface GitHubMilestone {
  title: string;
  state: "open" | "closed";
  dueOn?: string;
  description?: string;
  openIssues: number;
  closedIssues: number;
}

export interface GitHubPullRequest {
  number: number;
  title: string;
  body: string | null;
  state: "open" | "closed";
  merged: boolean;
  mergedAt: string | null;
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
  author: GitHubUser;
  labels: GitHubLabel[];
  milestone?: GitHubMilestone;
  additions: number;
  deletions: number;
  changedFiles: number;
  diff?: string;
  linkedIssues?: GitHubIssue[];
  reviewers?: GitHubUser[];
  htmlUrl: string;
  repo: string;
}

export interface GitHubIssue {
  number: number;
  title: string;
  body: string | null;
  state: "open" | "closed";
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
  author: GitHubUser;
  labels: GitHubLabel[];
  milestone?: GitHubMilestone;
  assignees: GitHubUser[];
  htmlUrl: string;
  repo: string;
}

export interface GitHubRepoStats {
  owner: string;
  repo: string;
  totalPRsMerged: number;
  totalIssuesClosed: number;
  totalPRsOpen: number;
  totalIssuesOpen: number;
  contributors: GitHubUser[];
  timeRange: {
    from: string;
    to: string;
  };
}

export interface EnrichedPR extends GitHubPullRequest {
  classification: PRClassification;
  businessContext: {
    summary: string;
    relatedConversations: string[];
    stakeholders: string[];
    goalMapping: string[];
  };
}
