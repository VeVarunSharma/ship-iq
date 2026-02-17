import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Target,
  BarChart3,
  Activity,
  Users,
  TrendingUp,
  GitPullRequest,
} from "lucide-react";
import Link from "next/link";

export default function DashboardOverview() {
  const stats = [
    {
      label: "Active Goals",
      value: "3",
      icon: Target,
      href: "/dashboard/goals",
      color: "text-emerald-500",
    },
    {
      label: "PRs This Sprint",
      value: "24",
      icon: GitPullRequest,
      href: "/dashboard/activity",
      color: "text-blue-500",
    },
    {
      label: "Velocity Trend",
      value: "+12%",
      icon: TrendingUp,
      href: "/dashboard/sprint",
      color: "text-amber-500",
    },
    {
      label: "Active Stakeholders",
      value: "6",
      icon: Users,
      href: "/dashboard/stakeholders",
      color: "text-purple-500",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Engineering intelligence — bridging what you ship with why it matters.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, href, color }) => (
          <Link key={label} href={href}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {label}
                </CardTitle>
                <Icon className={`h-5 w-5 ${color}`} />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{value}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Recent Sprint Highlights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-md border p-3">
              <div>
                <p className="text-sm font-medium">
                  Payment retry logic shipped
                </p>
                <p className="text-xs text-muted-foreground">
                  Reduces churn by est. 2% — aligned with Revenue OKR
                </p>
              </div>
              <div className="text-xs text-emerald-500 font-medium">
                Feature
              </div>
            </div>
            <div className="flex items-center justify-between rounded-md border p-3">
              <div>
                <p className="text-sm font-medium">CVE-2026-1234 patched</p>
                <p className="text-xs text-muted-foreground">
                  Critical security fix for SOC 2 compliance
                </p>
              </div>
              <div className="text-xs text-red-500 font-medium">Security</div>
            </div>
            <div className="flex items-center justify-between rounded-md border p-3">
              <div>
                <p className="text-sm font-medium">
                  Checkout race condition fixed
                </p>
                <p className="text-xs text-muted-foreground">
                  3 enterprise customer escalations resolved
                </p>
              </div>
              <div className="text-xs text-amber-500 font-medium">Bug Fix</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Goal Progress Snapshot
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                title: "Reduce Customer Churn by 5%",
                progress: 62,
                status: "on-track",
              },
              {
                title: "Achieve 99.95% Platform Uptime",
                progress: 45,
                status: "at-risk",
              },
              {
                title: "Increase Developer Velocity by 20%",
                progress: 28,
                status: "on-track",
              },
            ].map((goal) => (
              <div key={goal.title} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{goal.title}</p>
                  <span className="text-xs text-muted-foreground">
                    {goal.progress}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${
                      goal.status === "on-track"
                        ? "bg-emerald-500"
                        : "bg-amber-500"
                    }`}
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
