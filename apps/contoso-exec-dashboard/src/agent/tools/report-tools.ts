/**
 * Report Tools for ShipIQ Agent
 * Provides tool definitions for formatting and generating reports
 */

import {
  formatEnrichedPR,
  formatSprintReport,
  formatGoalProgress,
} from "@/lib/formatters";
import type { EnrichedPR } from "@/types/github";
import type { SprintReport } from "@/types/sprint";
import type { GoalProgress } from "@/types/goals";
import type { ToolDefinition } from "./github-tools";

export const formatPRReportTool: ToolDefinition = {
  name: "format_pr_report",
  description: "Format an enriched PR into a clean markdown report",
  parameters: {
    enriched_pr: {
      type: "object",
      description: "The enriched PR data object",
      required: true,
    },
  },
  handler: async (params): Promise<string> => {
    return formatEnrichedPR(params.enriched_pr as EnrichedPR);
  },
};

export const formatSprintReportTool: ToolDefinition = {
  name: "format_sprint_report",
  description: "Format a sprint intelligence report into clean markdown",
  parameters: {
    report: {
      type: "object",
      description: "The sprint report data object",
      required: true,
    },
  },
  handler: async (params): Promise<string> => {
    return formatSprintReport(params.report as SprintReport);
  },
};

export const formatGoalReportTool: ToolDefinition = {
  name: "format_goal_report",
  description: "Format goal/OKR progress into a clean markdown report",
  parameters: {
    goals: {
      type: "object",
      description: "Array of goal progress data",
      required: true,
    },
  },
  handler: async (params): Promise<string> => {
    return formatGoalProgress(params.goals as GoalProgress[]);
  },
};

export const allReportTools: ToolDefinition[] = [
  formatPRReportTool,
  formatSprintReportTool,
  formatGoalReportTool,
];
