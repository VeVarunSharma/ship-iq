# ShipIQ — Setup Guide

## Prerequisites

| Requirement  | Version      | Purpose               |
| ------------ | ------------ | --------------------- |
| Node.js      | 22+          | Runtime               |
| pnpm         | 9+           | Package manager       |
| Git          | Latest       | Version control       |
| GitHub Token | PAT or OAuth | GitHub API access     |
| Azure CLI    | Latest       | Deployment (optional) |

## Step 1: Clone & Install

```bash
git clone https://github.com/VeVarunSharma/ship-iq.git
cd ship-iq
pnpm install
```

This installs dependencies for both workspace packages:
- `@shipiq/contoso-exec-dashboard` — Executive dashboard + agent
- `@shipiq/contoso-octocat-app` — GitHub repo seeder CLI

## Step 2: Environment Configuration

### Dashboard Environment

Create a `.env` file in `apps/contoso-exec-dashboard/`:

```bash
cp apps/contoso-exec-dashboard/.env.example apps/contoso-exec-dashboard/.env
```

```env
# GitHub API Token (required)
GITHUB_TOKEN=ghp_your_github_token_here

# Work IQ Configuration (optional - mock mode available)
WORKIQ_ENABLED=false

# Microsoft Entra ID (required if WORKIQ_ENABLED=true)
AZURE_TENANT_ID=your_tenant_id
AZURE_CLIENT_ID=your_client_id
AZURE_CLIENT_SECRET=your_client_secret
```

### Seeder Environment

Create a `.env` file in `apps/contoso-octocat-app/`:

```bash
cp apps/contoso-octocat-app/.env.example apps/contoso-octocat-app/.env
```

```env
# GitHub PAT with repo scope (required)
GITHUB_TOKEN=ghp_your_github_token_here

# Target repo to seed (owner/repo format)
GITHUB_TARGET_REPO=YourOrg/contoso-platform-demo

# Set to "true" for preview mode
DRY_RUN=false
```

### Getting a GitHub Token

1. Go to GitHub → Settings → Developer Settings → Personal Access Tokens
2. Generate a new token with scopes: `repo`, `read:org`
3. Copy the token to the relevant `.env` file(s)

### Work IQ Configuration (Optional)

ShipIQ works in **mock mode** by default, providing realistic demo data. To enable live Work IQ:

1. Register an app in Microsoft Entra ID
2. Grant Microsoft Graph permissions (Mail.Read, Calendar.Read, TeamMember.Read.All)
3. Set `WORKIQ_ENABLED=true` in the dashboard `.env`

## Step 3: Configure Goals (Optional)

```bash
cp apps/contoso-exec-dashboard/shipiq.config.example.yaml apps/contoso-exec-dashboard/shipiq.config.yaml
```

Edit `shipiq.config.yaml` to define your business goals and map them to GitHub labels:

```yaml
goals:
  - id: "my-goal"
    title: "My Business Goal"
    category: "Revenue"
    target_date: "2026-06-30"
    github_labels: ["my-label"]
    keywords: ["relevant", "keywords"]
```

## Step 4: Seed a Demo Repository

Before starting the dashboard, you can seed a target GitHub repo with realistic engineering artifacts:

```bash
# Preview what will be created (no API calls)
pnpm seed:dry-run

# Seed everything: labels → milestones → issues → PRs
pnpm seed

# Or seed individual artifact types
pnpm --filter @shipiq/contoso-octocat-app seed:labels
pnpm --filter @shipiq/contoso-octocat-app seed:milestones
pnpm --filter @shipiq/contoso-octocat-app seed:issues
pnpm --filter @shipiq/contoso-octocat-app seed:prs
```

The seeder creates:
- **11 labels** covering PR classifications and goal mappings
- **2 milestones** (Sprint 12, Q1 Churn Initiative)
- **6 issues** with business context, stakeholder references, and goal mappings
- **6 pull requests** with seed branches, placeholder commits, labels, and auto-merge

## Step 5: Run

### Dashboard (Development)

```bash
pnpm dev
# Open http://localhost:3000/dashboard
```

### CLI

```bash
# Enrich a PR
pnpm cli enrich-pr --repo owner/repo --pr 123

# Sprint report
pnpm cli sprint-report --repo owner/repo --days 14

# Goal progress
pnpm cli goals --repo owner/repo
```

## Step 6: Deploy to Azure (Optional)

```bash
# Login to Azure
az login

# Create resource group
az group create --name shipiq-rg --location eastus

# Deploy infrastructure
az deployment group create \
  --resource-group shipiq-rg \
  --template-file infra/main.bicep \
  --parameters appName=shipiq

# Build and push container
docker build -t shipiq .
az containerapp up --name shipiq --resource-group shipiq-rg
```

## Workspace Scripts Reference

| Command             | Description                                           |
| -------------------- | ----------------------------------------------------- |
| `pnpm dev`           | Start the exec dashboard dev server                   |
| `pnpm build`         | Build all workspace packages                          |
| `pnpm start`         | Start the exec dashboard in production mode           |
| `pnpm typecheck`     | Run TypeScript checks across all packages             |
| `pnpm lint`          | Run ESLint across all packages                        |
| `pnpm cli`           | Run the ShipIQ CLI                                    |
| `pnpm agent`         | Run the ShipIQ agent directly                         |
| `pnpm seed`          | Seed the target GitHub repo with demo data            |
| `pnpm seed:dry-run`  | Preview seeding without making changes                |

## Troubleshooting

| Issue                  | Solution                                                            |
| ---------------------- | ------------------------------------------------------------------- |
| `GITHUB_TOKEN` not set | Create a PAT and add to the relevant `.env` file                    |
| Work IQ queries fail   | Set `WORKIQ_ENABLED=false` for mock mode                            |
| Port 3000 in use       | Use `pnpm dev -- -p 3001`                                          |
| TypeScript errors      | Run `pnpm typecheck` to see all errors                              |
| Seeder fails           | Check `GITHUB_TARGET_REPO` is set and token has `repo` scope        |
| Seed branches remain   | Run `pnpm --filter @shipiq/contoso-octocat-app clean`               |
