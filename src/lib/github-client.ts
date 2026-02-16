/**
 * GitHub API client wrapper for ShipIQ
 * Wraps Octokit with typed methods for PR/issue operations
 */

import { Octokit } from "@octokit/rest";
import type {
  GitHubPullRequest,
  GitHubIssue,
  GitHubUser,
  GitHubLabel,
  GitHubMilestone,
} from "@/types/github";

export class GitHubClient {
  private octokit: Octokit;

  constructor(token?: string) {
    this.octokit = new Octokit({
      auth: token || process.env.GITHUB_TOKEN,
    });
  }

  async getPullRequest(
    owner: string,
    repo: string,
    prNumber: number,
  ): Promise<GitHubPullRequest> {
    const { data } = await this.octokit.pulls.get({
      owner,
      repo,
      pull_number: prNumber,
    });

    return this.mapPullRequest(data, `${owner}/${repo}`);
  }

  async getPullRequestDiff(
    owner: string,
    repo: string,
    prNumber: number,
  ): Promise<string> {
    const { data } = await this.octokit.pulls.get({
      owner,
      repo,
      pull_number: prNumber,
      mediaType: { format: "diff" },
    });

    return data as unknown as string;
  }

  async listMergedPRs(
    owner: string,
    repo: string,
    since: string,
    until?: string,
  ): Promise<GitHubPullRequest[]> {
    const prs: GitHubPullRequest[] = [];
    let page = 1;

    while (true) {
      const { data } = await this.octokit.pulls.list({
        owner,
        repo,
        state: "closed",
        sort: "updated",
        direction: "desc",
        per_page: 100,
        page,
      });

      if (data.length === 0) break;

      for (const pr of data) {
        if (!pr.merged_at) continue;

        const mergedDate = new Date(pr.merged_at);
        const sinceDate = new Date(since);
        const untilDate = until ? new Date(until) : new Date();

        if (mergedDate < sinceDate) {
          return prs; // Past our window, stop
        }

        if (mergedDate <= untilDate) {
          prs.push(this.mapPullRequest(pr, `${owner}/${repo}`));
        }
      }

      page++;
      if (page > 10) break; // Safety limit
    }

    return prs;
  }

  async listClosedIssues(
    owner: string,
    repo: string,
    since: string,
  ): Promise<GitHubIssue[]> {
    const issues: GitHubIssue[] = [];
    let page = 1;

    while (true) {
      const { data } = await this.octokit.issues.listForRepo({
        owner,
        repo,
        state: "closed",
        since,
        sort: "updated",
        direction: "desc",
        per_page: 100,
        page,
      });

      if (data.length === 0) break;

      for (const issue of data) {
        // Skip pull requests (GitHub API returns PRs as issues too)
        if (issue.pull_request) continue;

        issues.push(this.mapIssue(issue, `${owner}/${repo}`));
      }

      page++;
      if (page > 10) break;
    }

    return issues;
  }

  async getIssue(
    owner: string,
    repo: string,
    issueNumber: number,
  ): Promise<GitHubIssue> {
    const { data } = await this.octokit.issues.get({
      owner,
      repo,
      issue_number: issueNumber,
    });

    return this.mapIssue(data, `${owner}/${repo}`);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private mapPullRequest(data: any, repo: string): GitHubPullRequest {
    return {
      number: data.number,
      title: data.title,
      body: data.body,
      state: data.state,
      merged: data.merged || false,
      mergedAt: data.merged_at,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
      closedAt: data.closed_at,
      author: this.mapUser(data.user),
      labels: (data.labels || []).map(this.mapLabel),
      milestone: data.milestone ? this.mapMilestone(data.milestone) : undefined,
      additions: data.additions || 0,
      deletions: data.deletions || 0,
      changedFiles: data.changed_files || 0,
      reviewers: (data.requested_reviewers || []).map(this.mapUser),
      htmlUrl: data.html_url,
      repo,
    };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private mapIssue(data: any, repo: string): GitHubIssue {
    return {
      number: data.number,
      title: data.title,
      body: data.body,
      state: data.state,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
      closedAt: data.closed_at,
      author: this.mapUser(data.user),
      labels: (data.labels || []).map(this.mapLabel),
      milestone: data.milestone ? this.mapMilestone(data.milestone) : undefined,
      assignees: (data.assignees || []).map(this.mapUser),
      htmlUrl: data.html_url,
      repo,
    };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private mapUser = (user: any): GitHubUser => ({
    login: user?.login || "unknown",
    avatarUrl: user?.avatar_url || "",
    name: user?.name,
    email: user?.email,
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private mapLabel = (label: any): GitHubLabel => ({
    name: typeof label === "string" ? label : label.name,
    color: typeof label === "string" ? "" : label.color || "",
    description: typeof label === "string" ? undefined : label.description,
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private mapMilestone = (milestone: any): GitHubMilestone => ({
    title: milestone.title,
    state: milestone.state,
    dueOn: milestone.due_on,
    description: milestone.description,
    openIssues: milestone.open_issues,
    closedIssues: milestone.closed_issues,
  });
}

export function parseRepoString(repoString: string): {
  owner: string;
  repo: string;
} {
  const parts = repoString.split("/");
  if (parts.length !== 2) {
    throw new Error(
      `Invalid repo format: "${repoString}". Expected "owner/repo".`,
    );
  }
  return { owner: parts[0], repo: parts[1] };
}
