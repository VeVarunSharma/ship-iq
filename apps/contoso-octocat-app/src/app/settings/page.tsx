import { Settings, Shield, Database, Globe } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Platform Settings</h1>
        <p className="mt-1 text-muted-foreground">
          Configuration and compliance settings for the Contoso Platform.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Security & Compliance
            </CardTitle>
            <CardDescription>
              SOC 2 compliance status and security posture
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">SOC 2 Type II</span>
              <Badge variant="success">Compliant</Badge>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm">CVE-2026-1234 (JSON Parser)</span>
              <Badge variant="success">Patched (PR #133)</Badge>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm">Dependency Audit</span>
              <Badge variant="success">0 critical</Badge>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm">Last Security Review</span>
              <Badge variant="outline">2026-02-10</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Infrastructure
            </CardTitle>
            <CardDescription>Platform deployment configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Environment</span>
              <Badge variant="outline">Production</Badge>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm">Region</span>
              <Badge variant="outline">East US 2</Badge>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm">Replicas</span>
              <Badge variant="outline">12 nodes</Badge>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm">Container Runtime</span>
              <Badge variant="outline">Azure Container Apps</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Multi-Tenant Configuration
            </CardTitle>
            <CardDescription>
              Tenant isolation via refactored auth middleware (PR #135)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Acme Corp", plan: "Enterprise", status: "active" },
              { name: "TechStart Inc", plan: "Business", status: "active" },
              { name: "GlobalBank", plan: "Enterprise", status: "active" },
            ].map((tenant) => (
              <div
                key={tenant.name}
                className="flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-medium">{tenant.name}</p>
                  <p className="text-xs text-muted-foreground">{tenant.plan}</p>
                </div>
                <Badge variant="success">{tenant.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Feature Flags
            </CardTitle>
            <CardDescription>Active feature toggles</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                flag: "payment-retry-v2",
                status: true,
                description: "Exponential backoff retry logic",
              },
              {
                flag: "checkout-distributed-lock",
                status: true,
                description: "Redis-based distributed session locking",
              },
              {
                flag: "otel-v2-traces",
                status: true,
                description: "OpenTelemetry v2 trace pipeline",
              },
              {
                flag: "otel-v2-metrics",
                status: true,
                description: "OpenTelemetry v2 metrics pipeline",
              },
              {
                flag: "otel-v2-logs",
                status: false,
                description: "OpenTelemetry v2 log pipeline (rolling out)",
              },
              {
                flag: "multi-tenant-auth",
                status: true,
                description: "Per-tenant auth policies",
              },
            ].map((ff) => (
              <div key={ff.flag} className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-sm">{ff.flag}</p>
                  <p className="text-xs text-muted-foreground">
                    {ff.description}
                  </p>
                </div>
                <Badge variant={ff.status ? "success" : "secondary"}>
                  {ff.status ? "ON" : "OFF"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
