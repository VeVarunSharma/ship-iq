import {
  CreditCard,
  ShoppingCart,
  Activity,
  Shield,
  Clock,
  CheckCircle2,
  Users,
  TrendingUp,
} from "lucide-react";
import { MetricCard } from "@/components/platform/metric-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusIndicator } from "@/components/platform/status-indicator";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Platform Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Contoso Platform — real-time overview of payment processing, checkout,
          and API services.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Payment Success Rate"
          value="97.2%"
          change="+2.4% from last week"
          changeType="positive"
          icon={CreditCard}
          description="After retry logic deployment (PR #142)"
        />
        <MetricCard
          title="Active Checkouts"
          value="142"
          change="12 sessions/min"
          changeType="neutral"
          icon={ShoppingCart}
          description="0 race conditions detected (PR #139)"
        />
        <MetricCard
          title="Platform Uptime"
          value="99.92%"
          change="Target: 99.95%"
          changeType="negative"
          icon={Activity}
          description="OpenTelemetry v2 monitoring active (PR #137)"
        />
        <MetricCard
          title="API Response Time"
          value="45ms"
          change="-12ms from last sprint"
          changeType="positive"
          icon={TrendingUp}
          description="p99 latency across all v3 endpoints"
        />
      </div>

      {/* System Status + Recent Activity */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <StatusIndicator
              status="healthy"
              label="Payment Processing"
              value="97.2% success"
            />
            <StatusIndicator
              status="healthy"
              label="Checkout Service"
              value="142 active"
            />
            <StatusIndicator
              status="healthy"
              label="Authentication (Multi-tenant)"
              value="3 tenants"
            />
            <StatusIndicator
              status="healthy"
              label="API Gateway (v3)"
              value="45ms p99"
            />
            <StatusIndicator
              status="degraded"
              label="Monitoring Pipeline"
              value="OTel v2 rollout"
            />
            <StatusIndicator
              status="healthy"
              label="Security Posture"
              value="SOC 2 compliant"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Engineering Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                title: "Payment retry logic deployed",
                author: "Alex Rivera",
                time: "2 days ago",
                pr: "#142",
              },
              {
                title: "Checkout race condition fixed",
                author: "Alex Rivera",
                time: "3 days ago",
                pr: "#139",
              },
              {
                title: "OpenTelemetry v2 upgrade",
                author: "Chris Martinez",
                time: "5 days ago",
                pr: "#137",
              },
              {
                title: "Multi-tenant auth middleware",
                author: "Maya Johnson",
                time: "6 days ago",
                pr: "#135",
              },
              {
                title: "CVE-2026-1234 patched",
                author: "Chris Martinez",
                time: "8 days ago",
                pr: "#133",
              },
              {
                title: "API v3 docs published",
                author: "Maya Johnson",
                time: "10 days ago",
                pr: "#130",
              },
            ].map((item) => (
              <div
                key={item.pr}
                className="flex items-center justify-between rounded-md border p-3"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.author} · {item.time}
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  {item.pr}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Team */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Engineering Team — Sprint 12
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                name: "Alex Rivera",
                role: "Senior Platform Engineer",
                prs: 2,
                focus: "Payment reliability, API performance",
              },
              {
                name: "Maya Johnson",
                role: "Frontend Engineer",
                prs: 2,
                focus: "Multi-tenant auth, API documentation",
              },
              {
                name: "Chris Martinez",
                role: "SRE Lead",
                prs: 2,
                focus: "Monitoring upgrade, Security patches",
              },
            ].map((member) => (
              <div key={member.name} className="rounded-lg border p-4">
                <p className="font-medium">{member.name}</p>
                <p className="text-xs text-muted-foreground">{member.role}</p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {member.prs} PRs merged
                  </Badge>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {member.focus}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
