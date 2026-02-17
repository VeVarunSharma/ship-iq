# Contoso Platform (Octocat App)

A mock Contoso engineering platform built with Next.js 15 + shadcn/ui. This app simulates the real product that Contoso's engineering team builds — including payment processing, checkout sessions, API management, and monitoring dashboards.

Each page in the app directly ties to the engineering PRs tracked in the ShipIQ executive dashboard, creating a coherent end-to-end demo story.

The app also includes a **CLI seeder** that creates real GitHub issues, PRs, labels, and milestones in a target repository, matching the mock data shown in the ShipIQ executive dashboard.

## Web App

```bash
# From workspace root
pnpm install

# Start the Contoso Platform web app (port 3001)
pnpm dev:octocat
```

### Pages

| Route         | Description                                     | Related PR    |
| ------------- | ----------------------------------------------- | ------------- |
| `/`           | Platform dashboard — key metrics, system health | All           |
| `/payments`   | Payment processing with retry pipeline          | PR #142       |
| `/checkout`   | Checkout sessions with distributed locking      | PR #139       |
| `/monitoring` | OpenTelemetry v2 observability                  | PR #137       |
| `/api-docs`   | API v3 endpoint documentation                   | PR #130       |
| `/settings`   | Security, compliance, multi-tenant config       | PR #133, #135 |

## CLI Seeder

```bash
# Set up environment
cp apps/contoso-octocat-app/.env.example apps/contoso-octocat-app/.env
# Edit .env with your GitHub token and target repo

# Preview what will be created (dry run)
pnpm seed:dry-run

# Seed everything
pnpm seed

# Check seeding status
pnpm --filter @shipiq/contoso-octocat-app status

# Clean up seeded artifacts
pnpm --filter @shipiq/contoso-octocat-app clean
```

### CLI Commands

```bash
# Seed all artifacts (labels → milestones → issues → PRs)
tsx src/cli.ts seed all [--dry-run] [--repo owner/repo] [--verbose]

# Seed individual types
tsx src/cli.ts seed labels
tsx src/cli.ts seed milestones
tsx src/cli.ts seed issues
tsx src/cli.ts seed prs

# Clean up seeded artifacts
tsx src/cli.ts clean [--repo owner/repo]

# Check seeding status
tsx src/cli.ts status [--repo owner/repo]
```

### Seeded Artifacts

| Type       | Count | Examples                                                |
| ---------- | ----- | ------------------------------------------------------- |
| Labels     | 11    | feature, bug, tech-debt, security, churn-reduction      |
| Milestones | 2     | Sprint 12, Q1 Churn Initiative                          |
| Issues     | 6     | Payment retry, checkout fix, OTel upgrade, CVE patch    |
| PRs        | 6     | Matching PRs with branches, commits, labels, auto-merge |
