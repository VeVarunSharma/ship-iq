/**
 * Goal Tools for ShipIQ Agent
 * Provides tool definitions for OKR/goal management
 */

import {
  loadConfig,
  matchGoalByLabels,
  matchGoalByKeywords,
} from "@/lib/config";
import type { GoalConfig } from "@/types/goals";
import type { ToolDefinition } from "./github-tools";

export const getGoalsTool: ToolDefinition = {
  name: "get_goals",
  description:
    "Get all configured business goals/OKRs from the ShipIQ configuration",
  parameters: {
    config_path: {
      type: "string",
      description: "Optional path to shipiq.config.yaml",
    },
  },
  handler: async (params): Promise<GoalConfig[]> => {
    const config = loadConfig(params.config_path as string | undefined);
    return config.goals;
  },
};

export const matchGoalsByLabelsTool: ToolDefinition = {
  name: "match_goals_by_labels",
  description: "Find which business goals match a set of GitHub labels",
  parameters: {
    labels: {
      type: "string",
      description: "Comma-separated list of GitHub label names",
      required: true,
    },
  },
  handler: async (params): Promise<GoalConfig[]> => {
    const config = loadConfig();
    const labels = (params.labels as string).split(",").map((l) => l.trim());
    return matchGoalByLabels(config, labels);
  },
};

export const matchGoalsByKeywordsTool: ToolDefinition = {
  name: "match_goals_by_keywords",
  description:
    "Find which business goals match based on keyword analysis of text content",
  parameters: {
    text: {
      type: "string",
      description:
        "Text content to match against goal keywords (e.g., PR title + description)",
      required: true,
    },
  },
  handler: async (params): Promise<GoalConfig[]> => {
    const config = loadConfig();
    return matchGoalByKeywords(config, params.text as string);
  },
};

export const allGoalTools: ToolDefinition[] = [
  getGoalsTool,
  matchGoalsByLabelsTool,
  matchGoalsByKeywordsTool,
];
