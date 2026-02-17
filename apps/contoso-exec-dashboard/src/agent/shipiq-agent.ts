/**
 * ShipIQ Agent — Core orchestration class
 * Coordinates GitHub data, Work IQ context, and Copilot SDK to deliver
 * business-contextualized engineering intelligence
 */

import { GitHubClient, parseRepoString } from "@/lib/github-client";
import { WorkIQClient } from "@/lib/workiq-client";
import {
  loadConfig,
  matchGoalByLabels,
  matchGoalByKeywords,
} from "@/lib/config";
import { buildPREnrichmentPrompt } from "@/agent/prompts/pr-enrichment";
import { buildSprintReportPrompt } from "@/agent/prompts/sprint-report";
import { buildStakeholderRoutingPrompt } from "@/agent/prompts/stakeholder";
import { buildGoalAlignmentPrompt } from "@/agent/prompts/goal-alignment";
import type {
  EnrichedPR,
  PRClassification,
  GitHubPullRequest,
} from "@/types/github";
import type { GoalProgress, GoalStatus, ShipIQConfig } from "@/types/goals";
import type {
  SprintReport,
  SprintReportItem,
  SprintCategoryBreakdown,
} from "@/types/sprint";

export class ShipIQAgent {
  private github: GitHubClient;
  private workiq: WorkIQClient;
  private config: ShipIQConfig;

  constructor() {
    this.github = new GitHubClient();
    this.workiq = new WorkIQClient();
    this.config = loadConfig();
  }

  /**
   * Capability 1: PR → Business Context Enrichment
   */
  async enrichPR(repoString: string, prNumber: number): Promise<EnrichedPR> {
    const { owner, repo } = parseRepoString(repoString);
    console.log(`[ShipIQ] Enriching PR #${prNumber} from ${repoString}...`);

    // Step 1: Fetch PR details from GitHub
    const pr = await this.github.getPullRequest(owner, repo, prNumber);
    console.log(`[ShipIQ] Fetched PR: "${pr.title}"`);

    // Step 2: Get diff for better classification
    let diff: string | undefined;
    try {
      diff = await this.github.getPullRequestDiff(owner, repo, prNumber);
    } catch {
      console.warn("[ShipIQ] Could not fetch PR diff, proceeding without it");
    }

    // Step 3: Classify the PR and extract topics
    const analysis = await this.analyzePR(pr, diff);

    // Step 4: Query Work IQ for business context
    const topics = analysis.topics.join(", ") || pr.title;
    const workiqContext = await this.workiq.queryContext(topics);

    // Step 5: Match to goals
    const labelNames = pr.labels.map((l) => l.name);
    const goalsByLabels = matchGoalByLabels(this.config, labelNames);
    const goalsByKeywords = matchGoalByKeywords(
      this.config,
      `${pr.title} ${pr.body || ""}`,
    );
    const allGoals = [...new Set([...goalsByLabels, ...goalsByKeywords])];

    // Step 6: Build enriched PR
    const enriched: EnrichedPR = {
      ...pr,
      diff,
      classification: analysis.classification,
      businessContext: {
        summary: workiqContext.summary,
        relatedConversations: [
          ...workiqContext.relatedEmails.map(
            (e) => `📧 Email: "${e.subject}" from ${e.from.displayName}`,
          ),
          ...workiqContext.relatedMeetings.map(
            (m) =>
              `📅 Meeting: "${m.subject}" organized by ${m.organizer.displayName}`,
          ),
          ...workiqContext.relatedMessages.map(
            (m) =>
              `💬 Teams: "${m.content.slice(0, 80)}..." from ${m.from.displayName}`,
          ),
        ],
        stakeholders: workiqContext.involvedPeople.map(
          (p) =>
            `${p.displayName} (${p.jobTitle || "Unknown role"}, ${p.department || "Unknown dept"})`,
        ),
        goalMapping: allGoals.map((g) => `${g.title} [${g.category}]`),
      },
    };

    console.log(
      `[ShipIQ] PR enrichment complete. Classification: ${analysis.classification}`,
    );
    return enriched;
  }

  /**
   * Capability 2: Sprint Intelligence Report
   */
  async generateSprintReport(
    repoString: string,
    days: number = 14,
  ): Promise<SprintReport> {
    const { owner, repo } = parseRepoString(repoString);
    const since = new Date(
      Date.now() - days * 24 * 60 * 60 * 1000,
    ).toISOString();
    console.log(
      `[ShipIQ] Generating sprint report for ${repoString} (last ${days} days)...`,
    );

    // Step 1: Fetch merged PRs and closed issues
    const mergedPRs = await this.github.listMergedPRs(owner, repo, since);
    const closedIssues = await this.github.listClosedIssues(owner, repo, since);
    console.log(
      `[ShipIQ] Found ${mergedPRs.length} merged PRs, ${closedIssues.length} closed issues`,
    );

    // Step 2: Classify each PR using prompt templates
    // In Agentic Workflow mode, the Copilot engine uses buildSprintReportPrompt
    // for LLM-powered batch classification. For CLI mode, we classify individually.
    const sprintPrompt = buildSprintReportPrompt(
      mergedPRs,
      closedIssues,
      repoString,
      days,
    );
    console.log(
      `[ShipIQ] Generated sprint prompt (${sprintPrompt.length} chars)`,
    );

    const classifiedItems: SprintReportItem[] = [];
    for (const pr of mergedPRs) {
      const analysis = await this.analyzePR(pr);
      const goalMatches = [
        ...matchGoalByLabels(
          this.config,
          pr.labels.map((l) => l.name),
        ),
        ...matchGoalByKeywords(this.config, `${pr.title} ${pr.body || ""}`),
      ];

      classifiedItems.push({
        type: analysis.classification,
        title: pr.title,
        prNumber: pr.number,
        repo: repoString,
        author: pr.author.login,
        businessContext: analysis.businessImpact,
        goalMapping: [...new Set(goalMatches)].map((g) => g.title),
        mergedAt: pr.mergedAt || pr.updatedAt,
      });
    }

    // Step 3: Query Work IQ for cross-team context
    const allTopics = classifiedItems
      .flatMap((item) => item.title.split(" "))
      .slice(0, 5)
      .join(", ");
    const workiqContext = await this.workiq.queryContext(allTopics);

    // Step 4: Build report
    const features = classifiedItems.filter((i) => i.type === "feature");
    const bugFixes = classifiedItems.filter((i) => i.type === "bug-fix");
    const techDebt = classifiedItems.filter((i) => i.type === "tech-debt");
    const security = classifiedItems.filter((i) => i.type === "security");

    const makeCategoryBreakdown = (
      category: PRClassification,
      items: SprintReportItem[],
    ): SprintCategoryBreakdown => ({
      category,
      count: items.length,
      items,
    });

    const report: SprintReport = {
      repo: repoString,
      timeRange: {
        from: since,
        to: new Date().toISOString(),
        days,
      },
      executiveSummary: this.generateExecutiveSummary(
        classifiedItems,
        repoString,
        days,
      ),
      businessValueDelivered: makeCategoryBreakdown("feature", features),
      riskReduction: makeCategoryBreakdown("bug-fix", bugFixes),
      techDebtAddressed: makeCategoryBreakdown("tech-debt", techDebt),
      securityImprovements: makeCategoryBreakdown("security", security),
      allItems: classifiedItems,
      crossTeamCollaboration: [],
      whatsNext: workiqContext.relatedMeetings
        .filter((m) => new Date(m.startTime) > new Date())
        .map(
          (m) =>
            `Upcoming: "${m.subject}" on ${new Date(m.startTime).toLocaleDateString()}`,
        ),
      velocityHistory: [],
      enrichedPRs: [],
      generatedAt: new Date().toISOString(),
    };

    console.log("[ShipIQ] Sprint report generated");
    return report;
  }

  /**
   * Capability 3: Stakeholder Routing
   */
  async routeToStakeholder(
    repoString: string,
    prNumber: number,
  ): Promise<{
    stakeholder: { name: string; email: string; reason: string } | null;
    message: string;
    urgency: string;
  }> {
    const { owner, repo } = parseRepoString(repoString);
    console.log(`[ShipIQ] Finding stakeholder for PR #${prNumber}...`);

    const pr = await this.github.getPullRequest(owner, repo, prNumber);

    // Determine routing reason
    const reason = this.determineRoutingReason(pr);
    if (!reason) {
      return {
        stakeholder: null,
        message: "This PR does not require stakeholder routing.",
        urgency: "low",
      };
    }

    // Find candidate stakeholders from Work IQ
    const candidates = await this.workiq.findPeople(pr.title);

    // Generate stakeholder routing prompt for Copilot SDK
    const routingPrompt = buildStakeholderRoutingPrompt(pr, candidates, reason);
    console.log(
      `[ShipIQ] Generated routing prompt (${routingPrompt.length} chars)`,
    );

    if (candidates.length === 0) {
      return {
        stakeholder: null,
        message: `PR #${prNumber} needs stakeholder input (${reason}) but no candidates found in Work IQ.`,
        urgency: "medium",
      };
    }

    // Select best candidate (prefer highest activity relevance)
    const selected = candidates[0];

    return {
      stakeholder: {
        name: selected.displayName,
        email: selected.email,
        reason: `Recently active on topics related to this PR. ${selected.recentActivity?.[0] || ""}`,
      },
      message: this.buildStakeholderMessage(pr, selected, reason),
      urgency: this.assessUrgency(pr),
    };
  }

  /**
   * Capability 4: Goal/OKR Progress Tracking
   */
  async getGoalProgress(repoString: string): Promise<GoalProgress[]> {
    const { owner, repo } = parseRepoString(repoString);
    console.log(`[ShipIQ] Calculating goal progress for ${repoString}...`);

    const goals: GoalProgress[] = [];

    // Generate goal alignment prompt for Copilot SDK
    // In Agentic Workflow mode, the Copilot engine uses this prompt for
    // LLM-powered goal matching with semantic understanding.
    const since90 = new Date(
      Date.now() - 90 * 24 * 60 * 60 * 1000,
    ).toISOString();
    const allPRs = await this.github.listMergedPRs(owner, repo, since90);
    const allClosedIssues = await this.github.listClosedIssues(
      owner,
      repo,
      since90,
    );
    const alignmentPrompt = buildGoalAlignmentPrompt(
      this.config.goals,
      allPRs,
      allClosedIssues,
    );
    console.log(
      `[ShipIQ] Generated goal alignment prompt (${alignmentPrompt.length} chars)`,
    );

    for (const goalConfig of this.config.goals) {
      // Fetch issues matching goal labels
      const since = new Date(
        Date.now() - 90 * 24 * 60 * 60 * 1000,
      ).toISOString(); // Last 90 days
      const allIssues = await this.github.listClosedIssues(owner, repo, since);
      const mergedPRs = await this.github.listMergedPRs(owner, repo, since);

      // Filter to goal-relevant items
      const relevantIssues = allIssues.filter((issue) => {
        const labels = issue.labels.map((l) => l.name.toLowerCase());
        return goalConfig.githubLabels.some((gl) =>
          labels.includes(gl.toLowerCase()),
        );
      });

      const relevantPRs = mergedPRs.filter((pr) => {
        const labels = pr.labels.map((l) => l.name.toLowerCase());
        return goalConfig.githubLabels.some((gl) =>
          labels.includes(gl.toLowerCase()),
        );
      });

      // Calculate progress
      const totalItems = relevantIssues.length + relevantPRs.length;
      const closedItems =
        relevantIssues.filter((i) => i.state === "closed").length +
        relevantPRs.filter((p) => p.merged).length;
      const progress =
        totalItems > 0 ? Math.round((closedItems / totalItems) * 100) : 0;

      // Determine status
      const status = this.assessGoalStatus(progress, goalConfig.targetDate);

      // Get business context from Work IQ
      const workiqContext = await this.workiq.queryContext(goalConfig.title);

      goals.push({
        goalId: goalConfig.id,
        title: goalConfig.title,
        category: goalConfig.category,
        targetDate: goalConfig.targetDate,
        status,
        progress,
        linkedPRs: {
          total: relevantPRs.length,
          merged: relevantPRs.filter((p) => p.merged).length,
          open: relevantPRs.filter((p) => !p.merged && p.state === "open")
            .length,
          inReview: 0,
        },
        linkedIssues: {
          total: relevantIssues.length,
          closed: relevantIssues.filter((i) => i.state === "closed").length,
          open: relevantIssues.filter((i) => i.state === "open").length,
        },
        businessContext: {
          summary: workiqContext.summary,
          recentStakeholderActivity: workiqContext.involvedPeople
            .flatMap((p) =>
              (p.recentActivity || []).map((a) => `${p.displayName}: ${a}`),
            )
            .slice(0, 3),
          relatedConversations:
            workiqContext.relatedEmails.length +
            workiqContext.relatedMeetings.length,
        },
        lastUpdated: new Date().toISOString(),
      });
    }

    console.log(`[ShipIQ] Goal progress calculated for ${goals.length} goals`);
    return goals;
  }

  // --- Private Helpers ---

  private async analyzePR(
    pr: GitHubPullRequest,
    _diff?: string,
  ): Promise<{
    classification: PRClassification;
    topics: string[];
    businessImpact: string;
  }> {
    // Use LLM-powered classification via Copilot SDK prompt templates
    // The buildPREnrichmentPrompt generates a structured prompt that the
    // Copilot SDK (via GitHub Agentic Workflows) uses for classification.
    // For CLI/API mode, we use heuristic classification as a fast fallback.
    const prompt = buildPREnrichmentPrompt(pr, _diff);
    console.log(
      `[ShipIQ] Generated enrichment prompt (${prompt.length} chars)`,
    );

    // Heuristic classification (fast path for CLI/API)
    // In Agentic Workflow mode, the Copilot engine uses the prompt templates
    // directly for LLM-powered classification with full context.
    const classification = this.classifyByHeuristics(pr);
    const topics = this.extractTopics(pr);
    const businessImpact = this.assessBusinessImpact(pr, classification);

    return { classification, topics, businessImpact };
  }

  private classifyByHeuristics(pr: GitHubPullRequest): PRClassification {
    const text =
      `${pr.title} ${pr.body || ""} ${pr.labels.map((l) => l.name).join(" ")}`.toLowerCase();

    if (
      text.match(
        /security|cve|vulnerability|auth|permission|xss|csrf|injection/,
      )
    )
      return "security";
    if (text.match(/fix|bug|error|crash|regression|hotfix|patch/))
      return "bug-fix";
    if (text.match(/refactor|cleanup|debt|deprecat|migrate|upgrade|dependency/))
      return "tech-debt";
    if (
      text.match(/ci|cd|deploy|infra|terraform|bicep|docker|pipeline|monitor/)
    )
      return "infrastructure";
    if (text.match(/doc|readme|comment|guide|tutorial|changelog/))
      return "documentation";
    return "feature";
  }

  private extractTopics(pr: GitHubPullRequest): string[] {
    const topics: string[] = [];

    // Extract from labels
    topics.push(...pr.labels.map((l) => l.name));

    // Extract key nouns from title (simplified)
    const words = pr.title
      .split(/\s+/)
      .filter(
        (w) =>
          w.length > 3 &&
          !["with", "from", "this", "that", "have"].includes(w.toLowerCase()),
      );
    topics.push(...words.slice(0, 3));

    return [...new Set(topics)];
  }

  private assessBusinessImpact(
    pr: GitHubPullRequest,
    classification: PRClassification,
  ): string {
    switch (classification) {
      case "feature":
        return `New feature "${pr.title}" adds capability that may impact user workflows and business metrics.`;
      case "bug-fix":
        return `Bug fix addresses an issue that was affecting system reliability. Changes span ${pr.changedFiles} files.`;
      case "tech-debt":
        return `Technical debt reduction improves long-term maintainability and reduces future development costs.`;
      case "security":
        return `Security improvement strengthens the platform's security posture and reduces risk exposure.`;
      case "infrastructure":
        return `Infrastructure change improves deployment pipeline, reliability, or operational efficiency.`;
      case "documentation":
        return `Documentation update improves team knowledge sharing and onboarding efficiency.`;
    }
  }

  private generateExecutiveSummary(
    items: SprintReportItem[],
    repo: string,
    days: number,
  ): string {
    const features = items.filter((i) => i.type === "feature").length;
    const bugFixes = items.filter((i) => i.type === "bug-fix").length;
    const security = items.filter((i) => i.type === "security").length;

    const parts: string[] = [];
    parts.push(
      `In the last ${days} days, ${repo} delivered ${items.length} changes.`,
    );

    if (features > 0) parts.push(`${features} new feature(s) were shipped.`);
    if (bugFixes > 0)
      parts.push(`${bugFixes} bug fix(es) improved platform stability.`);
    if (security > 0)
      parts.push(
        `${security} security improvement(s) strengthened the platform.`,
      );

    return parts.join(" ");
  }

  private determineRoutingReason(pr: GitHubPullRequest): string | null {
    const labels = pr.labels.map((l) => l.name.toLowerCase());
    const text = `${pr.title} ${pr.body || ""}`.toLowerCase();

    if (labels.includes("needs-decision") || text.includes("needs decision"))
      return "Needs business decision";
    if (labels.includes("breaking-change") || text.includes("breaking change"))
      return "Breaking change requires stakeholder approval";
    if (text.includes("api deprecation") || text.includes("deprecating"))
      return "API deprecation needs stakeholder awareness";
    if (labels.includes("customer-impact"))
      return "Customer-facing impact needs review";

    return null;
  }

  private buildStakeholderMessage(
    pr: GitHubPullRequest,
    stakeholder: { displayName: string; jobTitle?: string },
    reason: string,
  ): string {
    return `Hi ${stakeholder.displayName},

The engineering team has a change that needs your input:

**PR #${pr.number}: ${pr.title}**
Repository: ${pr.repo}
Author: ${pr.author.login}

**Why your input is needed:** ${reason}

**What we need from you:** Please review and provide your decision or feedback by end of this week.

This was routed to you because Work IQ identified you as an active stakeholder on this topic area.

— ShipIQ`;
  }

  private assessUrgency(pr: GitHubPullRequest): string {
    const labels = pr.labels.map((l) => l.name.toLowerCase());
    if (labels.includes("critical") || labels.includes("urgent")) return "high";
    if (labels.includes("breaking-change")) return "high";
    return "medium";
  }

  private assessGoalStatus(progress: number, targetDate: string): GoalStatus {
    const now = new Date();
    const target = new Date(targetDate);
    const daysRemaining =
      (target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);

    if (progress >= 100) return "completed";
    if (daysRemaining < 0) return "blocked";
    if (progress < 30 && daysRemaining < 30) return "at-risk";
    if (progress < 50 && daysRemaining < 14) return "blocked";
    return "on-track";
  }
}
