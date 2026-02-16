/**
 * OKR/Goal types for ShipIQ
 */

export type GoalStatus = "on-track" | "at-risk" | "blocked" | "completed";
export type GoalCategory =
  | "Revenue"
  | "Reliability"
  | "Engineering"
  | "Growth"
  | "Security"
  | "Customer Experience";

export interface GoalConfig {
  id: string;
  title: string;
  category: GoalCategory | string;
  targetDate: string;
  githubLabels: string[];
  githubMilestone?: string;
  keywords: string[];
}

export interface GoalProgress {
  goalId: string;
  title: string;
  category: string;
  targetDate: string;
  status: GoalStatus;
  progress: number; // 0-100
  linkedPRs: {
    total: number;
    merged: number;
    open: number;
    inReview: number;
  };
  linkedIssues: {
    total: number;
    closed: number;
    open: number;
  };
  businessContext: {
    summary: string;
    recentStakeholderActivity: string[];
    relatedConversations: number;
  };
  lastUpdated: string;
}

export interface ShipIQConfig {
  goals: GoalConfig[];
}
