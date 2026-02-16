# ShipIQ

> **Engineering Intelligence — Bridge what you ship with why it matters.**

ShipIQ is an agentic solution built with the **GitHub Copilot SDK** that connects engineering activity (GitHub) with business context (Microsoft 365 via Work IQ). It helps engineering leaders, PMs, and executives maintain a shared understanding of what engineering is delivering and why it matters to business goals.

**[Full Documentation →](docs/README.md)** | **[Architecture →](docs/architecture.md)** | **[Setup Guide →](docs/setup-guide.md)**

## Quick Start

```bash
# Clone and install
git clone https://github.com/VeVarunSharma/ship-iq.git
cd ship-iq
pnpm install

# Set up environment
cp .env.example .env
# Add your GITHUB_TOKEN

# Start the dashboard
pnpm dev

# Or use the CLI
pnpm cli enrich-pr --repo owner/repo --pr 123
pnpm cli sprint-report --repo owner/repo --days 14
pnpm cli goals --repo owner/repo
```

## What ShipIQ Does

| Capability              | What                                                      | Why                                                                 |
| ----------------------- | --------------------------------------------------------- | ------------------------------------------------------------------- |
| **PR Enrichment**       | Analyze PRs and enrich with business context from Work IQ | Engineers see technical diffs; executives need business impact      |
| **Sprint Intelligence** | Generate business-audience sprint reports                 | Replace "we merged 24 PRs" with "we reduced churn risk by 40%"      |
| **Goal/OKR Tracking**   | Map engineering work to business objectives               | Close the loop between code and OKRs                                |
| **Stakeholder Routing** | Route decisions to the right business person              | Find who's been discussing a topic, not just who's on the org chart |

## Built With

- [GitHub Copilot SDK](https://github.com/github/copilot-sdk) — Agentic AI core
- [Microsoft Work IQ](https://microsoft.com/workiq) — M365 organizational context (MCP)
- [Next.js 15](https://nextjs.org) — Dashboard framework
- [shadcn/ui](https://ui.shadcn.com) + [Recharts](https://recharts.org) — UI & data viz
- [Octokit](https://github.com/octokit) — GitHub API

---

Built for the **FY26 GitHub Copilot SDK Enterprise Challenge** at Microsoft.
