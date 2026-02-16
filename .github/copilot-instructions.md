# ShipIQ — Copilot Custom Instructions

## Project Overview

ShipIQ is an agentic solution for the FY26 GitHub Copilot SDK Enterprise Challenge hackathon at Microsoft. It bridges the gap between engineering activity (tracked in GitHub) and business/organizational context (tracked in Microsoft 365 via Work IQ), solving the #1 invisible enterprise pain point: engineering-business misalignment.

## What ShipIQ Does

ShipIQ is a GitHub Copilot SDK-powered agent + executive-facing dashboard that helps engineering leaders, product managers, and business stakeholders maintain a shared, always-current understanding of:

1. **WHAT** engineering is delivering (from GitHub data)
2. **WHY** it matters to the business (from Work IQ organizational context)
3. **WHO** cares about it (stakeholders identified from Work IQ)
4. **HOW** it maps to business goals and OKRs

## Tech Stack (Strict)

- **Language:** TypeScript only — no plain JavaScript, ever
- **Agent runtime:** GitHub Copilot SDK (`@github/copilot-sdk`)
- **Frontend framework:** Next.js 15 (App Router)
- **UI components:** shadcn/ui + Tailwind CSS
- **Charts/data viz:** Recharts (shadcn/ui compatible)
- **Work IQ integration:** Microsoft Work IQ MCP Server (`@microsoft/workiq`)
- **GitHub integration:** Octokit (`@octokit/rest`, `@octokit/graphql`)
- **Auth:** Microsoft Entra ID (for Work IQ), GitHub OAuth / GitHub App (for GitHub API)
- **Deployment:** Azure Container Apps via Bicep
- **CI/CD:** GitHub Actions
- **Package manager:** pnpm

## Coding Conventions

- Use `async/await` everywhere — no raw promises or callbacks
- Use React Server Components by default; only add `'use client'` when interactivity requires it
- All components are functional — no class components
- Use TypeScript `interface` for component props, `type` for unions and utility types
- Enable `strict: true` in tsconfig.json
- Use absolute imports with `@/` prefix (e.g., `@/components/ui/button`)
- Prefer named exports over default exports
- All API responses must have TypeScript types/interfaces defined
- Error handling: use try/catch with typed error responses, never swallow errors silently
- Logging: use structured logging (console for now, pluggable later)
- File naming: kebab-case for files, PascalCase for components, camelCase for functions/variables

## Architecture Rules

- Agent logic lives in `/src/agent/` — this is the Copilot SDK agentic core
- Dashboard app lives in `/src/app/` — this is the Next.js App Router frontend
- Shared types live in `/src/types/`
- API routes (Next.js Route Handlers) live in `/src/app/api/` and serve as the bridge between the agent and the dashboard
- MCP server configuration is declared in `/mcp.json` at the project root
- Agent tools are modular — one file per tool category in `/src/agent/tools/`

## Project Constraints

- Solo developer, 3-week timeline (deadline: March 7, 2026)
- Must demonstrate real GitHub Copilot SDK integration (not just raw LLM API calls)
- Must demonstrate real Work IQ MCP Server integration
- CLI surface is the primary agent interface; dashboard is the primary business-user interface
- Code must be clean, well-documented, and production-quality
- Include error handling, graceful degradation if Work IQ is unavailable
- All documentation goes in `/docs/`

## Hackathon Submission Requirements

The repo must include:

- `/src/` — working code (agent + dashboard)
- `/docs/` — README with problem → solution, prereqs, setup, deployment, architecture diagram, RAI notes
- `AGENTS.md` — custom agent instructions
- `mcp.json` — MCP server declarations
- `/presentations/ShipIQ.pptx` — demo deck
- `.github/workflows/` — CI/CD pipelines
