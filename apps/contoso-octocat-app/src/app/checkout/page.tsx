import { ShoppingCart, Users, AlertTriangle, Clock } from "lucide-react";
import { MetricCard } from "@/components/platform/metric-card";
import { CheckoutFlow } from "@/components/platform/checkout-flow";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function CheckoutPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Checkout Sessions</h1>
        <p className="mt-1 text-muted-foreground">
          Real-time checkout session management with distributed locking.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Active Sessions"
          value="142"
          change="12 per minute"
          changeType="neutral"
          icon={ShoppingCart}
        />
        <MetricCard
          title="Concurrent Users"
          value="89"
          change="Peak: 234 today"
          changeType="neutral"
          icon={Users}
        />
        <MetricCard
          title="Race Conditions"
          value="0"
          change="Fixed in PR #139"
          changeType="positive"
          icon={AlertTriangle}
        />
        <MetricCard
          title="Avg Checkout Time"
          value="3.2m"
          change="-0.8m from last week"
          changeType="positive"
          icon={Clock}
        />
      </div>

      <CheckoutFlow />

      <Card>
        <CardHeader>
          <CardTitle>Session Handler Architecture</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 rounded-lg border p-4">
              <p className="text-sm font-medium">Distributed Locking</p>
              <p className="text-xs text-muted-foreground">
                Redis-based distributed locks prevent concurrent session
                modifications. Lock TTL: 30s with auto-renewal.
              </p>
              <Badge variant="success" className="text-xs">
                No conflicts detected
              </Badge>
            </div>
            <div className="space-y-2 rounded-lg border p-4">
              <p className="text-sm font-medium">Session Conflict Resolution</p>
              <p className="text-xs text-muted-foreground">
                Automatic detection and resolution of conflicting checkout
                sessions from the same user across multiple devices.
              </p>
              <Badge variant="success" className="text-xs">
                Active — 3 resolutions today
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
