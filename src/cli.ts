#!/usr/bin/env node

/**
 * ShipIQ CLI — Command-line interface for engineering intelligence
 *
 * Commands:
 *   enrich-pr     Enrich a PR with business context
 *   sprint-report Generate sprint intelligence report
 *   route         Route a PR to the right business stakeholder
 *   goals         Show goal/OKR progress
 *   dashboard     Start the dashboard server
 *   interactive   Start interactive chat mode
 */

import { Command } from "commander";
import { createAgent } from "@/agent/index";
import {
  formatEnrichedPR,
  formatSprintReport,
  formatGoalProgress,
} from "@/lib/formatters";

const program = new Command();

program
  .name("shipiq")
  .description(
    "ShipIQ — Engineering intelligence powered by GitHub Copilot SDK + Work IQ",
  )
  .version("0.1.0");

// --- enrich-pr ---
program
  .command("enrich-pr")
  .description("Enrich a pull request with business context from Work IQ")
  .requiredOption(
    "--repo <owner/repo>",
    "GitHub repository (owner/repo format)",
  )
  .requiredOption("--pr <number>", "Pull request number", parseInt)
  .option("--json", "Output as JSON instead of markdown")
  .action(async (options) => {
    try {
      const agent = createAgent();
      const enriched = await agent.enrichPR(options.repo, options.pr);

      if (options.json) {
        console.log(JSON.stringify(enriched, null, 2));
      } else {
        console.log(formatEnrichedPR(enriched));
      }
    } catch (error) {
      console.error(
        "[ShipIQ] Error enriching PR:",
        error instanceof Error ? error.message : error,
      );
      process.exit(1);
    }
  });

// --- sprint-report ---
program
  .command("sprint-report")
  .description(
    "Generate a sprint intelligence report for business stakeholders",
  )
  .requiredOption(
    "--repo <owner/repo>",
    "GitHub repository (owner/repo format)",
  )
  .option("--days <number>", "Number of days to include", parseInt, 14)
  .option("--json", "Output as JSON instead of markdown")
  .action(async (options) => {
    try {
      const agent = createAgent();
      const report = await agent.generateSprintReport(
        options.repo,
        options.days,
      );

      if (options.json) {
        console.log(JSON.stringify(report, null, 2));
      } else {
        console.log(formatSprintReport(report));
      }
    } catch (error) {
      console.error(
        "[ShipIQ] Error generating sprint report:",
        error instanceof Error ? error.message : error,
      );
      process.exit(1);
    }
  });

// --- route ---
program
  .command("route")
  .description("Route a PR to the appropriate business stakeholder")
  .requiredOption(
    "--repo <owner/repo>",
    "GitHub repository (owner/repo format)",
  )
  .requiredOption("--pr <number>", "Pull request number", parseInt)
  .action(async (options) => {
    try {
      const agent = createAgent();
      const result = await agent.routeToStakeholder(options.repo, options.pr);

      if (result.stakeholder) {
        console.log(`\n📬 Stakeholder Routing Result\n`);
        console.log(
          `**Routed to:** ${result.stakeholder.name} (${result.stakeholder.email})`,
        );
        console.log(`**Reason:** ${result.stakeholder.reason}`);
        console.log(`**Urgency:** ${result.urgency}`);
        console.log(`\n--- Message Draft ---\n`);
        console.log(result.message);
      } else {
        console.log(`\n${result.message}`);
      }
    } catch (error) {
      console.error(
        "[ShipIQ] Error routing PR:",
        error instanceof Error ? error.message : error,
      );
      process.exit(1);
    }
  });

// --- goals ---
program
  .command("goals")
  .description("Show OKR/goal progress mapped to engineering activity")
  .requiredOption(
    "--repo <owner/repo>",
    "GitHub repository (owner/repo format)",
  )
  .option("--json", "Output as JSON instead of markdown")
  .action(async (options) => {
    try {
      const agent = createAgent();
      const goals = await agent.getGoalProgress(options.repo);

      if (options.json) {
        console.log(JSON.stringify(goals, null, 2));
      } else {
        console.log(formatGoalProgress(goals));
      }
    } catch (error) {
      console.error(
        "[ShipIQ] Error fetching goals:",
        error instanceof Error ? error.message : error,
      );
      process.exit(1);
    }
  });

// --- dashboard ---
program
  .command("dashboard")
  .description("Start the ShipIQ executive dashboard (Next.js)")
  .option("--port <number>", "Port number", "3000")
  .action(async (options) => {
    console.log(`[ShipIQ] Starting dashboard on port ${options.port}...`);
    console.log(`[ShipIQ] Open http://localhost:${options.port}/dashboard`);
    console.log(`[ShipIQ] Use 'pnpm dev' to start in development mode`);

    // In production, this would start the Next.js server
    const { execSync } = await import("child_process");
    try {
      execSync(`npx next dev -p ${options.port}`, { stdio: "inherit" });
    } catch {
      // User terminated
    }
  });

// --- interactive ---
program
  .command("interactive")
  .description("Start interactive chat mode with the ShipIQ agent")
  .action(async () => {
    console.log("🤖 ShipIQ Interactive Mode");
    console.log(
      "Ask me about your engineering activity and business alignment.",
    );
    console.log('Type "exit" to quit.\n');

    const readline = await import("readline");
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    const askQuestion = () => {
      rl.question("shipiq> ", async (input) => {
        const trimmed = input.trim();
        if (trimmed === "exit" || trimmed === "quit") {
          console.log("Goodbye!");
          rl.close();
          return;
        }

        if (!trimmed) {
          askQuestion();
          return;
        }

        // In production, this would send to the Copilot SDK agent loop
        console.log(`[ShipIQ] Processing: "${trimmed}"`);
        console.log(
          "[ShipIQ] Interactive mode requires Copilot SDK integration.",
        );
        console.log(
          "[ShipIQ] Use specific commands (enrich-pr, sprint-report, route, goals) for now.\n",
        );

        askQuestion();
      });
    };

    askQuestion();
  });

program.parse();
