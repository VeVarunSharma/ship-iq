# ShipIQ — Architecture (v2)

## Architecture Overview

ShipIQ is a **pnpm workspace monorepo** with two apps:

1. **`apps/contoso-exec-dashboard/`** — Executive dashboard + Copilot SDK agent (Next.js 15 App Router). Runs automatically via GitHub Agentic Workflows powered by the GitHub Copilot SDK, and provides an executive-facing dashboard for business stakeholders.

2. **`apps/contoso-octocat-app/`** — Mock Contoso Platform app (Next.js 15 + shadcn/ui) + GitHub repo seeder CLI. Simulates the actual product the engineering team builds (payments, checkout, monitoring, API docs, settings). Each page ties to engineering PRs tracked in the exec dashboard. Also includes a CLI seeder for hydrating a target GitHub repository with realistic artifacts.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    ShipIQ Monorepo Architecture                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  apps/contoso-exec-dashboard/ (Next.js 15 App Router)     │ │
│  │                                                            │ │
│  │  ┌───────────────┐    ┌──────────────────────────────────┐│ │
│  │  │   CLI / User  │    │     Executive Dashboard          ││ │
│  │  │               │    │     (shadcn/ui + Recharts)       ││ │
│  │  │  shipiq       │    │                                  ││ │
│  │  │  enrich-pr    │    │  /dashboard/goals                ││ │
│  │  │  sprint-report│    │  /dashboard/sprint               ││ │
│  │  │  route        │    │  /dashboard/activity             ││ │
│  │  │  goals        │    │  /dashboard/stakeholders         ││ │
│  │  └───────┬───────┘    └──────────────┬───────────────────┘│ │
│  │          │                           │                     │ │
│  │          ▼                           ▼                     │ │
│  │  ┌─────────────────────────────────────────────────────┐  │ │
│  │  │              Next.js API Routes                     │  │ │
│  │  │  /api/enrich-pr  /api/sprint-report  /api/goals    │  │ │
│  │  │  /api/activity   /api/stakeholders                  │  │ │
│  │  └───────────────────────┬─────────────────────────────┘  │ │
│  │                          │                                 │ │
│  │                          ▼                                 │ │
│  │  ┌─────────────────────────────────────────────────────┐  │ │
│  │  │           ShipIQ Agent (Copilot SDK)                │  │ │
│  │  │                                                     │  │ │
│  │  │  ┌───────────┐  ┌──────────────┐  ┌─────────────┐ │  │ │
│  │  │  │PR Enricher│  │Sprint Report │  │ Stakeholder │ │  │ │
│  │  │  │           │  │  Generator   │  │   Router    │ │  │ │
│  │  │  └───────────┘  └──────────────┘  └─────────────┘ │  │ │
│  │  │  ┌───────────┐  ┌──────────────┐  ┌─────────────┐ │  │ │
│  │  │  │Goal Track.│  │  Classifier  │  │  Formatter  │ │  │ │
│  │  │  └───────────┘  └──────────────┘  └─────────────┘ │  │ │
│  │  └──────────┬────────────────────────────┬────────────┘  │ │
│  │             │                            │                │ │
│  └─────────────┼────────────────────────────┼────────────────┘ │
│                │                            │                   │
│  ┌─────────────┼────────────────────────────┼────────────────┐ │
│  │  apps/contoso-octocat-app/ (Next.js 15 + CLI) │                │ │
│  │             │                            │                │ │
│  │  Web App (Port 3001)                     │                │ │
│  │    /payments  /checkout  /monitoring      │                │ │
│  │    /api-docs  /settings                  │                │ │
│  │             │                            │                │ │
│  │  CLI Seeder ──►  Labels, Milestones, Issues, PRs  │ │
│  │             │      (via Octokit REST API)                 │ │
│  └─────────────┼────────────────────────────┼────────────────┘ │
│                │                            │                   │
│          ┌─────▼─────┐              ┌───────▼─────────┐       │
│          │  GitHub   │              │   Work IQ MCP   │       │
│          │  (Octokit)│              │  (@microsoft/   │       │
│          │           │              │   workiq)       │       │
│          └─────┬─────┘              └───────┬─────────┘       │
│                │                            │                   │
└────────────────┼────────────────────────────┼───────────────────┘
                 │                            │
                 ▼                            ▼
       ┌──────────────────┐      ┌──────────────────────┐
       │   GitHub API     │      │  Microsoft 365       │
       │                  │      │                      │
       │  - Pull Requests │      │  - Emails (Outlook)  │
       │  - Issues        │      │  - Meetings (Calendar)│
       │  - Diffs         │      │  - Teams Messages    │
       │  - Labels        │      │  - Documents (SPO)   │
       │  - Milestones    │      │  - People (Directory)│
       │  - CI/CD Status  │      │  - Availability      │
       └──────────────────┘      └──────────────────────┘
```

## Data Flow

### PR Enrichment Flow

1. User invokes `shipiq enrich-pr --repo owner/repo --pr 123`
2. Agent fetches PR details from GitHub (title, diff, labels, description)
3. Agent classifies PR type using heuristics + Copilot SDK
4. Agent extracts topics and queries Work IQ for business context
5. Agent matches PR to configured goals via labels + keywords
6. Agent returns enriched PR with business context, stakeholders, and goal mapping

### Sprint Intelligence Flow

1. Agent fetches all merged PRs and closed issues for the time window
2. Each item is classified and matched to goals
3. Work IQ is queried for cross-functional context
4. Agent generates executive summary in business language
5. Data feeds both CLI output and dashboard visualization

### Goal Tracking Flow

1. Goals defined in `shipiq.config.yaml` with GitHub label/keyword mappings
2. Agent fetches relevant issues/PRs per goal
3. Progress calculated from closed/merged items
4. Work IQ queried for stakeholder activity per goal
5. Status assessed (on-track / at-risk / blocked) based on progress vs. deadline

### Demo Seeding Flow (Contoso Octocat App)

1. User runs `pnpm seed --repo owner/repo` (or `pnpm seed:dry-run` for preview)
2. Seeder creates 11 labels covering PR classifications and goal mappings
3. Seeder creates 2 milestones (Sprint 12, Q1 Churn Initiative)
4. Seeder creates 6 issues with business context, stakeholder references, and goal mappings
5. Seeder creates 6 PRs with seed branches, placeholder commits, labels, and auto-merge
6. The seeded artifacts match the executive dashboard's mock data, enabling real GitHub → dashboard demos

## Technology Choices

| Component        | Technology             | Rationale                                                    |
| ---------------- | ---------------------- | ------------------------------------------------------------ |
| Agent Runtime    | GitHub Copilot SDK     | Hackathon requirement; provides agentic AI with tool use     |
| M365 Integration | Work IQ MCP Server     | Provides organizational context via Model Context Protocol   |
| GitHub API       | Octokit REST + GraphQL | Industry-standard GitHub SDK with TypeScript support         |
| Dashboard        | Next.js 15 App Router  | React Server Components for fast initial load                |
| UI Library       | shadcn/ui + Tailwind   | Production-quality, accessible, customizable components      |
| Charts           | Recharts               | React-native charts, shadcn/ui compatible                    |
| Repo Seeder      | Octokit + Commander    | CLI-driven seeder for hydrating demo repos                   |
| Mock Platform    | Next.js 15 + shadcn    | Simulates the Contoso product; ties pages to engineering PRs |
| Config           | YAML                   | Human-readable goal/OKR configuration                        |
| Monorepo         | pnpm workspaces        | Simple workspace management without Turborepo/Nx overhead    |
| Package Manager  | pnpm                   | Fast, efficient, workspace-friendly                          |
| Deployment       | Azure Container Apps   | Serverless containers, auto-scaling, Bicep IaC               |
