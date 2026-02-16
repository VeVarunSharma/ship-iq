/**
 * ShipIQ Agent — Entry point
 * Initializes the Copilot SDK agent, registers tools, and starts the agent loop
 */

import { ShipIQAgent } from "./shipiq-agent";
import { allGitHubTools } from "./tools/github-tools";
import { allWorkIQTools } from "./tools/workiq-tools";
import { allGoalTools } from "./tools/goal-tools";
import { allReportTools } from "./tools/report-tools";
import { SYSTEM_PROMPT } from "./prompts/system-prompt";

/**
 * All registered tools for the ShipIQ agent.
 * These are used by the GitHub Copilot SDK and Agentic Workflows.
 */
export const ALL_TOOLS = [
  ...allGitHubTools,
  ...allWorkIQTools,
  ...allGoalTools,
  ...allReportTools,
];

export function createAgent(): ShipIQAgent {
  console.log("[ShipIQ] Initializing agent with GitHub Copilot SDK...");
  console.log("[ShipIQ] System prompt loaded");
  console.log(`[ShipIQ] Registered ${ALL_TOOLS.length} total tools`);
  console.log(`[ShipIQ] System prompt: ${SYSTEM_PROMPT.length} chars`);

  // The Copilot SDK powers ShipIQ through:
  // 1. GitHub Agentic Workflows (gh-aw) — Copilot is the default AI engine
  //    for PR enrichment, sprint reports, goal mapping, and stakeholder routing
  // 2. @github/copilot/sdk — programmatic access for CLI interactive mode
  //    and LLM-powered PR classification/summarization
  // 3. MCP integration — Work IQ MCP server for M365 organizational context

  const agent = new ShipIQAgent();
  console.log("[ShipIQ] Agent initialized successfully");
  return agent;
}

export { ShipIQAgent };
export { SYSTEM_PROMPT };
export type { ToolDefinition } from "./tools/github-tools";
