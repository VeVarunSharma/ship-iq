# ShipIQ — Setup Guide

## Prerequisites

| Requirement  | Version      | Purpose               |
| ------------ | ------------ | --------------------- |
| Node.js      | 20+          | Runtime               |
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

## Step 2: Environment Configuration

Create a `.env` file in the project root:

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

### Getting a GitHub Token

1. Go to GitHub → Settings → Developer Settings → Personal Access Tokens
2. Generate a new token with scopes: `repo`, `read:org`
3. Copy the token to `.env`

### Work IQ Configuration (Optional)

ShipIQ works in **mock mode** by default, providing realistic demo data. To enable live Work IQ:

1. Register an app in Microsoft Entra ID
2. Grant Microsoft Graph permissions (Mail.Read, Calendar.Read, TeamMember.Read.All)
3. Set `WORKIQ_ENABLED=true` in `.env`

## Step 3: Configure Goals (Optional)

```bash
cp shipiq.config.example.yaml shipiq.config.yaml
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

## Step 4: Run

### Dashboard (Development)

```bash
pnpm dev
# Open http://localhost:3000/dashboard
```

### CLI

```bash
# Enrich a PR
pnpm cli enrich-pr --repo microsoft/vscode --pr 1234

# Sprint report
pnpm cli sprint-report --repo microsoft/vscode --days 14

# Goal progress
pnpm cli goals --repo microsoft/vscode
```

## Step 5: Deploy to Azure (Optional)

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

## Troubleshooting

| Issue                  | Solution                                 |
| ---------------------- | ---------------------------------------- |
| `GITHUB_TOKEN` not set | Create a PAT and add to `.env`           |
| Work IQ queries fail   | Set `WORKIQ_ENABLED=false` for mock mode |
| Port 3000 in use       | Use `pnpm dev -- -p 3001`                |
| TypeScript errors      | Run `pnpm typecheck` to see all errors   |
