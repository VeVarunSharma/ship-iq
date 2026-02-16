# ShipIQ — Architecture (v2)

## Architecture Overview

ShipIQ runs **automatically** via **GitHub Agentic Workflows** (`gh-aw`) powered by the **GitHub Copilot SDK**. No CLI required for end users — the workflows trigger on GitHub events and produce business-contextualized outputs as PR comments and issues.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    ShipIQ Architecture                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌───────────────┐    ┌──────────────────────────────────┐  │
│  │   CLI / User  │    │     Executive Dashboard          │  │
│  │               │    │     (Next.js 15 + shadcn/ui)     │  │
│  │  shipiq       │    │                                  │  │
│  │  enrich-pr    │    │  /dashboard/goals                │  │
│  │  sprint-report│    │  /dashboard/sprint               │  │
│  │  route        │    │  /dashboard/activity             │  │
│  │  goals        │    │  /dashboard/stakeholders         │  │
│  └───────┬───────┘    └──────────────┬───────────────────┘  │
│          │                           │                       │
│          ▼                           ▼                       │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Next.js API Routes                       │  │
│  │  /api/enrich-pr  /api/sprint-report  /api/goals      │  │
│  │  /api/activity   /api/stakeholders                    │  │
│  └───────────────────────┬───────────────────────────────┘  │
│                          │                                   │
│                          ▼                                   │
│  ┌───────────────────────────────────────────────────────┐  │
│  │           ShipIQ Agent (Copilot SDK)                  │  │
│  │                                                       │  │
│  │  ┌─────────────┐  ┌──────────────┐  ┌─────────────┐ │  │
│  │  │ PR Enricher │  │Sprint Report │  │ Stakeholder │ │  │
│  │  │             │  │  Generator   │  │   Router    │ │  │
│  │  └─────────────┘  └──────────────┘  └─────────────┘ │  │
│  │  ┌─────────────┐  ┌──────────────┐  ┌─────────────┐ │  │
│  │  │Goal Tracker │  │  Classifier  │  │  Formatter  │ │  │
│  │  └─────────────┘  └──────────────┘  └─────────────┘ │  │
│  └──────────┬────────────────────────────┬──────────────┘  │
│             │                            │                   │
│       ┌─────▼─────┐              ┌───────▼─────────┐       │
│       │  GitHub   │              │   Work IQ MCP   │       │
│       │  (Octokit)│              │  (@microsoft/   │       │
│       │           │              │   workiq)       │       │
│       └─────┬─────┘              └───────┬─────────┘       │
│             │                            │                   │
└─────────────┼────────────────────────────┼───────────────────┘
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

## Technology Choices

| Component        | Technology             | Rationale                                                  |
| ---------------- | ---------------------- | ---------------------------------------------------------- |
| Agent Runtime    | GitHub Copilot SDK     | Hackathon requirement; provides agentic AI with tool use   |
| M365 Integration | Work IQ MCP Server     | Provides organizational context via Model Context Protocol |
| GitHub API       | Octokit REST + GraphQL | Industry-standard GitHub SDK with TypeScript support       |
| Dashboard        | Next.js 15 App Router  | React Server Components for fast initial load              |
| UI Library       | shadcn/ui + Tailwind   | Production-quality, accessible, customizable components    |
| Charts           | Recharts               | React-native charts, shadcn/ui compatible                  |
| Config           | YAML                   | Human-readable goal/OKR configuration                      |
| Package Manager  | pnpm                   | Fast, efficient, workspace-friendly                        |
| Deployment       | Azure Container Apps   | Serverless containers, auto-scaling, Bicep IaC             |
