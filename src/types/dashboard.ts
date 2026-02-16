/**
 * Dashboard data types for ShipIQ
 */

import type { GoalProgress } from "./goals";
import type {
  SprintReport,
  SprintVelocityPoint,
  SprintComparison,
} from "./sprint";
import type { EnrichedPR } from "./github";

export interface DashboardOverview {
  totalGoals: number;
  goalsOnTrack: number;
  goalsAtRisk: number;
  goalsBlocked: number;
  prsThisSprint: number;
  issuesClosedThisSprint: number;
  topContributors: {
    name: string;
    avatar: string;
    prsCount: number;
  }[];
  lastUpdated: string;
}

export interface GoalsDashboardData {
  goals: GoalProgress[];
  filters: {
    categories: string[];
    teams: string[];
  };
}

export interface SprintDashboardData {
  report: SprintReport;
  velocity: SprintVelocityPoint[];
  comparison: SprintComparison;
}

export interface ActivityFeedData {
  items: EnrichedPR[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export interface StakeholderNode {
  id: string;
  name: string;
  role: "engineering" | "business" | "product" | "leadership";
  department?: string;
  engagementScore: number;
  recentTopics: string[];
  avatar?: string;
}

export interface StakeholderEdge {
  source: string;
  target: string;
  strength: number;
  context: string;
}

export interface StakeholderMapData {
  nodes: StakeholderNode[];
  edges: StakeholderEdge[];
  gaps: {
    area: string;
    description: string;
  }[];
}

export interface DateRange {
  from: string;
  to: string;
}

export interface DashboardFilters {
  repo: string;
  dateRange: DateRange;
  team?: string;
  category?: string;
}
