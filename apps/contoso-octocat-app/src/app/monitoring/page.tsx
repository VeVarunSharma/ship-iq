import {
  Activity,
  Cpu,
  HardDrive,
  Wifi,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { MetricCard } from "@/components/platform/metric-card";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatusIndicator } from "@/components/platform/status-indicator";
import { Progress } from "@/components/ui/progress";

export default function MonitoringPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Platform Monitoring
        </h1>
        <p className="mt-1 text-muted-foreground">
          OpenTelemetry v2 observability — traces, metrics, and logs.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Uptime (30d)"
          value="99.92%"
          change="Target: 99.95%"
          changeType="negative"
          icon={Activity}
        />
        <MetricCard
          title="CPU Utilization"
          value="42%"
          change="Avg across 12 nodes"
          changeType="neutral"
          icon={Cpu}
        />
        <MetricCard
          title="Memory Usage"
          value="67%"
          change="18.4 GB / 27.5 GB"
          changeType="neutral"
          icon={HardDrive}
        />
        <MetricCard
          title="Network I/O"
          value="2.4 Gbps"
          change="Ingress + Egress"
          changeType="neutral"
          icon={Wifi}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              Service Health
            </CardTitle>
            <CardDescription>
              All services monitored via OpenTelemetry v2 (PR #137)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <StatusIndicator
              status="healthy"
              label="API Gateway"
              value="45ms p99"
            />
            <StatusIndicator
              status="healthy"
              label="Payment Service"
              value="120ms p99"
            />
            <StatusIndicator
              status="healthy"
              label="Auth Service"
              value="22ms p99"
            />
            <StatusIndicator
              status="degraded"
              label="Search Service"
              value="340ms p99"
            />
            <StatusIndicator
              status="healthy"
              label="Notification Service"
              value="88ms p99"
            />
            <StatusIndicator
              status="healthy"
              label="Cache Layer"
              value="3ms p99"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-amber-500" />
              Recent Incidents
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                title: "Search service latency spike",
                time: "2 hours ago",
                status: "investigating",
                duration: "15 min",
              },
              {
                title: "Payment gateway timeout",
                time: "Yesterday",
                status: "resolved",
                duration: "3 min",
              },
              {
                title: "Database connection pool exhaustion",
                time: "3 days ago",
                status: "resolved",
                duration: "8 min",
              },
            ].map((incident) => (
              <div
                key={incident.title}
                className="space-y-1 rounded-lg border p-3"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{incident.title}</p>
                  <Badge
                    variant={
                      incident.status === "resolved" ? "success" : "warning"
                    }
                    className="text-xs"
                  >
                    {incident.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {incident.time} · Duration: {incident.duration}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>OpenTelemetry v2 Migration Status</CardTitle>
          <CardDescription>
            Trace/metric/log pipeline upgrade progress (PR #137)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { name: "Trace Pipeline", progress: 100 },
            { name: "Metrics Pipeline", progress: 85 },
            { name: "Log Pipeline", progress: 70 },
            { name: "Collector Configuration", progress: 100 },
            { name: "Dashboard Migration", progress: 60 },
          ].map((item) => (
            <div key={item.name} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span>{item.name}</span>
                <span className="font-medium">{item.progress}%</span>
              </div>
              <Progress value={item.progress} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
