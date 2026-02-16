# ShipIQ — Documentation

## Problem

Engineering teams and business stakeholders operate in separate systems:

- **Engineers** work in GitHub — PRs, issues, CI/CD, code reviews
- **Business leaders** work in Microsoft 365 — emails, Teams, meetings, documents, OKRs

The result is a persistent **engineering-business alignment gap**:

- Executives don't know what was shipped or why it matters
- Engineers don't know which business conversations relate to their work
- Sprint reports are manual, jargon-heavy, and rarely read
- Stakeholder routing for decisions is ad-hoc and slow
- Goal/OKR tracking against actual engineering output is disconnected

## Solution

**ShipIQ** is an agentic solution powered by the GitHub Copilot SDK that bridges this gap:

1. **Agent (CLI)** — Queries GitHub for engineering data, queries Work IQ for M365 organizational context, and uses the Copilot SDK to synthesize business-contextualized intelligence
2. **Dashboard (Next.js)** — Executive-facing web app showing goal progress, sprint reports, PR activity with business context, and stakeholder maps

### Key Innovation

ShipIQ doesn't just report _what_ was built — it explains _why it matters_ by combining:

- GitHub data (PRs, issues, diffs, labels, milestones)
- Work IQ data (emails, meetings, Teams messages, documents, people, calendar)
- Configured business goals/OKRs
- Copilot SDK intelligence for classification, summarization, and stakeholder identification

## Prerequisites

- Node.js 20+
- pnpm 9+
- GitHub Personal Access Token (for GitHub API)
- Microsoft Entra ID credentials (for Work IQ — optional, mock mode available)

## Setup

```bash
# 1. Clone the repository
git clone https://github.com/VeVarunSharma/ship-iq.git
cd ship-iq

# 2. Install dependencies
pnpm install

# 3. Configure environment
cp .env.example .env
# Edit .env with your tokens

# 4. Configure goals (optional)
cp shipiq.config.example.yaml shipiq.config.yaml
# Edit with your OKRs and GitHub label mappings

# 5. Start development server
pnpm dev
# Open http://localhost:3000/dashboard
```

## CLI Usage

```bash
# Enrich a PR with business context
pnpm cli enrich-pr --repo owner/repo --pr 123

# Generate sprint intelligence report
pnpm cli sprint-report --repo owner/repo --days 14

# Route a PR to a business stakeholder
pnpm cli route --repo owner/repo --pr 123

# Show goal/OKR progress
pnpm cli goals --repo owner/repo

# Interactive mode
pnpm cli interactive
```

## Deployment

ShipIQ deploys to **Azure Container Apps** using Bicep IaC:

```bash
# Deploy infrastructure
az deployment group create \
  --resource-group shipiq-rg \
  --template-file infra/main.bicep \
  --parameters appName=shipiq
```

See [setup-guide.md](setup-guide.md) for detailed deployment instructions.

## Architecture

See [architecture.md](architecture.md) for the full architecture diagram and explanation.

## Responsible AI

See [rai-notes.md](rai-notes.md) for responsible AI considerations.
