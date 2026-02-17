# ShipIQ — Copilot Custom Instructions

## Project Overview

ShipIQ is an agentic solution for the FY26 GitHub Copilot SDK Enterprise Challenge hackathon at Microsoft. It bridges the gap between engineering activity (tracked in GitHub) and business/organizational context (tracked in Microsoft 365 via Work IQ), solving the #1 invisible enterprise pain point: engineering-business misalignment.

## What ShipIQ Does

ShipIQ is a GitHub Copilot SDK-powered agent + executive-facing dashboard that helps engineering leaders, product managers, and business stakeholders maintain a shared, always-current understanding of:

1. **WHAT** engineering is delivering (from GitHub data)
2. **WHY** it matters to the business (from Work IQ organizational context)
3. **WHO** cares about it (stakeholders identified from Work IQ)
4. **HOW** it maps to business goals and OKRs

## Project Structure — pnpm Workspace Monorepo

```
ship-iq/                          # Workspace root
├── pnpm-workspace.yaml           # Declares apps/* as workspace packages
├── package.json                  # Root workspace scripts (dev, build, seed, etc.)
├── tsconfig.base.json            # Shared TypeScript compiler options
├── tsconfig.json                 # Root references to both apps
├── mcp.json                      # MCP server declarations (Work IQ)
├── AGENTS.md                     # Agent persona instructions
├── docs/                         # Project documentation
├── infra/                        # Azure Bicep IaC
├── .github/
│   ├── copilot-instructions.md   # This file
│   └── workflows/                # CI/CD pipelines
└── apps/
    ├── contoso-exec-dashboard/   # Executive dashboard + agent (Next.js 15)
    │   ├── package.json          # App-level deps (Next, React, Octokit, shadcn, etc.)
    │   ├── tsconfig.json         # Extends ../../tsconfig.base.json
    │   ├── next.config.ts
    │   ├── tailwind.config.ts
    │   ├── postcss.config.mjs
    │   ├── components.json       # shadcn/ui config
    │   ├── shipiq.config.example.yaml
    │   └── src/
    │       ├── cli.ts            # Commander CLI entry point
    │       ├── agent/            # Copilot SDK agentic core
    │       │   ├── index.ts
    │       │   ├── shipiq-agent.ts
    │       │   ├── prompts/      # LLM prompt templates
    │       │   └── tools/        # Agent tool definitions
    │       ├── app/              # Next.js App Router (dashboard UI)
    │       │   ├── layout.tsx
    │       │   ├── page.tsx
    │       │   ├── dashboard/    # Dashboard pages (goals, sprint, activity, stakeholders)
    │       │   └── api/          # Route Handlers (bridge agent ↔ dashboard)
    │       ├── components/       # React components (dashboard, layout, shared, ui)
    │       ├── lib/              # Utility modules (GitHub client, Work IQ client, config)
    │       └── types/            # TypeScript type definitions
    │
    └── contoso-octocat-app/      # Mock Contoso Platform app + seeder CLI
        ├── package.json          # Next.js, React, shadcn, Octokit, Commander
        ├── tsconfig.json         # Extends ../../tsconfig.base.json
        ├── next.config.ts        # Next.js config
        ├── tailwind.config.ts    # Tailwind + shadcn theme (blue-tinted)
        ├── postcss.config.mjs
        ├── components.json       # shadcn/ui config
        ├── .env.example
        └── src/
            ├── cli.ts            # CLI entry point (seed, clean, status commands)
            ├── client.ts         # Octokit factory + config resolution
            ├── logger.ts         # Chalk-based CLI logging
            ├── seed-data.ts      # Single source of truth for all demo data
            ├── types.ts          # Seeder type definitions
            ├── lib/              # Utilities (cn helper)
            ├── app/              # Next.js App Router (Contoso Platform UI)
            │   ├── layout.tsx    # Root layout with sidebar + topbar
            │   ├── page.tsx      # Platform dashboard
            │   ├── payments/     # Payment processing (PR #142)
            │   ├── checkout/     # Checkout sessions (PR #139)
            │   ├── monitoring/   # OTel v2 monitoring (PR #137)
            │   ├── api-docs/     # API v3 docs (PR #130)
            │   └── settings/     # Security/compliance (PRs #133, #135)
            ├── components/
            │   ├── layout/       # Sidebar, topbar, theme provider
            │   ├── platform/     # Domain components (metric-card, payment-table, etc.)
            │   └── ui/           # shadcn/ui primitives
            └── seeders/          # Individual seeder modules
                ├── labels.ts
                ├── milestones.ts
                ├── issues.ts
                └── pull-requests.ts
```

## Tech Stack (Strict)

- **Language:** TypeScript only — no plain JavaScript, ever
- **Monorepo:** pnpm workspaces (no Turborepo/Nx)
- **Agent runtime:** GitHub Copilot SDK (`@github/copilot-sdk`)
- **Frontend framework:** Next.js 15 (App Router) — in `contoso-exec-dashboard`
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

- **Root** is a pnpm workspace — `pnpm-workspace.yaml` declares `apps/*`
- **`apps/contoso-exec-dashboard/`** — the executive dashboard + agent (Next.js 15 App Router)
  - Agent logic lives in `src/agent/` — Copilot SDK agentic core
  - Dashboard UI lives in `src/app/` — Next.js App Router frontend
  - Shared types live in `src/types/`
  - API routes in `src/app/api/` bridge the agent and the dashboard
  - Agent tools are modular — one file per tool category in `src/agent/tools/`
- **`apps/contoso-octocat-app/`** — Mock Contoso Platform app (Next.js 15 + shadcn/ui) + GitHub repo seeder CLI
  - Web app simulates the actual Contoso product (payments, checkout, monitoring, API docs, settings)
  - Each page ties to engineering PRs tracked in the exec dashboard (PR #142 → payments, etc.)
  - CLI seeder hydrates a configurable target repo with labels, milestones, issues, and PRs
  - Seed data in `src/seed-data.ts` is the single source of truth for demo artifacts
  - Runs on port 3001 (exec dashboard on 3000)
- MCP server configuration is declared in `/mcp.json` at the project root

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

- `/apps/` — working code (both apps)
- `/docs/` — README with problem → solution, prereqs, setup, deployment, architecture diagram, RAI notes
- `AGENTS.md` — custom agent instructions
- `mcp.json` — MCP server declarations
- `/presentations/ShipIQ.pptx` — demo deck
- `.github/workflows/` — CI/CD pipelines
