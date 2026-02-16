/**
 * ShipIQ configuration loader
 * Reads and validates shipiq.config.yaml for goal/OKR definitions
 */

import { readFileSync, existsSync } from "fs";
import { resolve } from "path";
import { parse } from "yaml";
import type { ShipIQConfig, GoalConfig } from "@/types/goals";

const DEFAULT_CONFIG_PATHS = [
  "shipiq.config.yaml",
  "shipiq.config.yml",
  ".shipiq.yaml",
  ".shipiq.yml",
];

export function loadConfig(configPath?: string): ShipIQConfig {
  const resolvedPath = findConfigFile(configPath);

  if (!resolvedPath) {
    console.warn(
      "[ShipIQ] No configuration file found. Using empty goal list.",
    );
    return { goals: [] };
  }

  try {
    const raw = readFileSync(resolvedPath, "utf-8");
    const parsed = parse(raw) as Record<string, unknown>;
    return validateConfig(parsed);
  } catch (error) {
    console.error(
      `[ShipIQ] Failed to load config from ${resolvedPath}:`,
      error,
    );
    return { goals: [] };
  }
}

function findConfigFile(explicitPath?: string): string | null {
  if (explicitPath) {
    const resolved = resolve(explicitPath);
    if (existsSync(resolved)) return resolved;
    console.warn(`[ShipIQ] Config file not found: ${resolved}`);
    return null;
  }

  for (const candidate of DEFAULT_CONFIG_PATHS) {
    const resolved = resolve(process.cwd(), candidate);
    if (existsSync(resolved)) return resolved;
  }

  return null;
}

function validateConfig(raw: Record<string, unknown>): ShipIQConfig {
  const goals: GoalConfig[] = [];

  if (!raw.goals || !Array.isArray(raw.goals)) {
    return { goals: [] };
  }

  for (const goal of raw.goals) {
    if (!goal.id || !goal.title) {
      console.warn("[ShipIQ] Skipping goal without id or title:", goal);
      continue;
    }

    goals.push({
      id: String(goal.id),
      title: String(goal.title),
      category: String(goal.category || "Uncategorized"),
      targetDate: String(goal.target_date || ""),
      githubLabels: Array.isArray(goal.github_labels)
        ? goal.github_labels.map(String)
        : [],
      githubMilestone: goal.github_milestone
        ? String(goal.github_milestone)
        : undefined,
      keywords: Array.isArray(goal.keywords) ? goal.keywords.map(String) : [],
    });
  }

  return { goals };
}

export function getGoalById(
  config: ShipIQConfig,
  goalId: string,
): GoalConfig | undefined {
  return config.goals.find((g) => g.id === goalId);
}

export function matchGoalByLabels(
  config: ShipIQConfig,
  labels: string[],
): GoalConfig[] {
  const labelSet = new Set(labels.map((l) => l.toLowerCase()));
  return config.goals.filter((goal) =>
    goal.githubLabels.some((gl) => labelSet.has(gl.toLowerCase())),
  );
}

export function matchGoalByKeywords(
  config: ShipIQConfig,
  text: string,
): GoalConfig[] {
  const lowerText = text.toLowerCase();
  return config.goals.filter((goal) =>
    goal.keywords.some((kw) => lowerText.includes(kw.toLowerCase())),
  );
}
