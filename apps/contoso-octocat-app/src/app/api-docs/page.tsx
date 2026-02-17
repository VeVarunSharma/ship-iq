import { FileText, Code, BookOpen, Zap } from "lucide-react";
import { MetricCard } from "@/components/platform/metric-card";
import { ApiEndpointCard } from "@/components/platform/api-endpoint-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const v3Endpoints = [
  {
    method: "GET" as const,
    path: "/api/v3/payments",
    description: "List all payments with pagination and filtering",
    version: "v3" as const,
    status: "stable" as const,
  },
  {
    method: "POST" as const,
    path: "/api/v3/payments",
    description: "Create a new payment intent with retry configuration",
    version: "v3" as const,
    status: "stable" as const,
  },
  {
    method: "GET" as const,
    path: "/api/v3/checkout/sessions",
    description: "List active checkout sessions with conflict status",
    version: "v3" as const,
    status: "stable" as const,
  },
  {
    method: "POST" as const,
    path: "/api/v3/checkout/sessions",
    description: "Create a new checkout session with distributed locking",
    version: "v3" as const,
    status: "stable" as const,
  },
  {
    method: "GET" as const,
    path: "/api/v3/tenants",
    description: "List tenants in the multi-tenant platform",
    version: "v3-beta" as const,
    status: "beta" as const,
  },
  {
    method: "POST" as const,
    path: "/api/v3/tenants",
    description: "Provision a new tenant with isolated auth policies",
    version: "v3-beta" as const,
    status: "beta" as const,
  },
  {
    method: "GET" as const,
    path: "/api/v3/monitoring/health",
    description: "Platform health check with OpenTelemetry v2 status",
    version: "v3" as const,
    status: "stable" as const,
  },
  {
    method: "GET" as const,
    path: "/api/v3/monitoring/metrics",
    description: "Prometheus-compatible metrics endpoint",
    version: "v3" as const,
    status: "stable" as const,
  },
];

const v2Endpoints = [
  {
    method: "GET" as const,
    path: "/api/v2/payments",
    description: "List payments (deprecated — use v3)",
    version: "v2" as const,
    status: "deprecated" as const,
  },
  {
    method: "POST" as const,
    path: "/api/v2/checkout",
    description: "Legacy checkout flow (deprecated — use v3)",
    version: "v2" as const,
    status: "deprecated" as const,
  },
];

export default function ApiDocsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Documentation</h1>
        <p className="mt-1 text-muted-foreground">
          Contoso Platform REST API — v3 endpoints with authentication, rate
          limits, and code examples.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="v3 Endpoints"
          value="8"
          change="Published via PR #130"
          changeType="positive"
          icon={Code}
        />
        <MetricCard
          title="v2 Deprecated"
          value="2"
          change="Sunset: 2026-06-30"
          changeType="neutral"
          icon={FileText}
        />
        <MetricCard
          title="Avg Response"
          value="45ms"
          change="p99 across all endpoints"
          changeType="neutral"
          icon={Zap}
        />
        <MetricCard
          title="Active Consumers"
          value="47"
          change="12 partner integrations"
          changeType="neutral"
          icon={BookOpen}
        />
      </div>

      <Tabs defaultValue="v3">
        <TabsList>
          <TabsTrigger value="v3">
            v3 Endpoints ({v3Endpoints.length})
          </TabsTrigger>
          <TabsTrigger value="v2">
            v2 Deprecated ({v2Endpoints.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="v3" className="mt-4 space-y-3">
          {v3Endpoints.map((endpoint) => (
            <ApiEndpointCard
              key={`${endpoint.method}-${endpoint.path}`}
              {...endpoint}
            />
          ))}
        </TabsContent>

        <TabsContent value="v2" className="mt-4 space-y-3">
          {v2Endpoints.map((endpoint) => (
            <ApiEndpointCard
              key={`${endpoint.method}-${endpoint.path}`}
              {...endpoint}
            />
          ))}
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle>Authentication</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 rounded-lg border p-4">
              <p className="text-sm font-medium">Multi-Tenant Auth</p>
              <p className="text-xs text-muted-foreground">
                Per-tenant API keys with scoped permissions. Auth middleware
                refactored for isolation in PR #135.
              </p>
              <div className="flex gap-1">
                <Badge variant="outline" className="text-xs">
                  Bearer Token
                </Badge>
                <Badge variant="outline" className="text-xs">
                  API Key
                </Badge>
                <Badge variant="outline" className="text-xs">
                  OAuth 2.0
                </Badge>
              </div>
            </div>
            <div className="space-y-2 rounded-lg border p-4">
              <p className="text-sm font-medium">Rate Limits</p>
              <p className="text-xs text-muted-foreground">
                Per-tenant rate limiting with burst allowance.
              </p>
              <div className="flex gap-1">
                <Badge variant="outline" className="text-xs">
                  1000 req/min
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Burst: 50
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
