/**
 * Sprint report types for ShipIQ
 */

import type { PRClassification, EnrichedPR } from "./github";

export interface SprintReportItem {
  type: PRClassification;
  title: string;
  prNumber: number;
  repo: string;
  author: string;
  businessContext: string;
  goalMapping: string[];
  mergedAt: string;
}

export interface SprintCategoryBreakdown {
  category: PRClassification;
  count: number;
  items: SprintReportItem[];
}

export interface CrossTeamCollaboration {
  team1: string;
  team2: string;
  sharedPRs: number;
  collaborators: string[];
}

export interface SprintVelocityPoint {
  sprintLabel: string;
  startDate: string;
  endDate: string;
  prsDelivered: number;
  issuesClosed: number;
  features: number;
  bugFixes: number;
  techDebt: number;
}

export interface SprintReport {
  repo: string;
  timeRange: {
    from: string;
    to: string;
    days: number;
  };
  executiveSummary: string;
  businessValueDelivered: SprintCategoryBreakdown;
  riskReduction: SprintCategoryBreakdown;
  techDebtAddressed: SprintCategoryBreakdown;
  securityImprovements: SprintCategoryBreakdown;
  allItems: SprintReportItem[];
  crossTeamCollaboration: CrossTeamCollaboration[];
  whatsNext: string[];
  velocityHistory: SprintVelocityPoint[];
  enrichedPRs: EnrichedPR[];
  generatedAt: string;
}

export interface SprintComparison {
  planned: {
    features: number;
    bugFixes: number;
    total: number;
  };
  delivered: {
    features: number;
    bugFixes: number;
    total: number;
  };
  completionRate: number;
}
