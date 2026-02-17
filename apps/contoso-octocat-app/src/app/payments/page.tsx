import { CreditCard, TrendingUp, AlertTriangle, RefreshCw } from "lucide-react";
import { MetricCard } from "@/components/platform/metric-card";
import { PaymentTable } from "@/components/platform/payment-table";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Payment Processing
        </h1>
        <p className="mt-1 text-muted-foreground">
          Enterprise payment pipeline with exponential backoff retry logic.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Success Rate"
          value="97.2%"
          change="+2.4% after retry logic"
          changeType="positive"
          icon={CreditCard}
        />
        <MetricCard
          title="Transactions Today"
          value="1,284"
          change="+18% vs. yesterday"
          changeType="positive"
          icon={TrendingUp}
        />
        <MetricCard
          title="Failed (Pre-retry)"
          value="36"
          change="28 recovered via retry"
          changeType="neutral"
          icon={AlertTriangle}
        />
        <MetricCard
          title="Avg Retry Count"
          value="1.3"
          change="Max 5 retries configured"
          changeType="neutral"
          icon={RefreshCw}
        />
      </div>

      <PaymentTable />

      <Card>
        <CardHeader>
          <CardTitle>Retry Pipeline Configuration</CardTitle>
          <CardDescription>
            Exponential backoff with jitter — deployed via PR #142
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2 rounded-lg border p-4">
              <p className="text-sm font-medium">Retry Strategy</p>
              <p className="text-xs text-muted-foreground">
                Exponential backoff with decorrelated jitter
              </p>
              <div className="flex flex-wrap gap-1">
                <Badge variant="outline" className="text-xs">
                  Base: 500ms
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Max: 30s
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Max Retries: 5
                </Badge>
              </div>
            </div>
            <div className="space-y-2 rounded-lg border p-4">
              <p className="text-sm font-medium">Dead Letter Queue</p>
              <p className="text-xs text-muted-foreground">
                Failed transactions after max retries are sent to DLQ for manual
                review
              </p>
              <div className="flex flex-wrap gap-1">
                <Badge variant="success" className="text-xs">
                  Active
                </Badge>
                <Badge variant="outline" className="text-xs">
                  8 items in queue
                </Badge>
              </div>
            </div>
            <div className="space-y-2 rounded-lg border p-4">
              <p className="text-sm font-medium">Circuit Breaker</p>
              <p className="text-xs text-muted-foreground">
                Automatically halts retries when gateway error rate exceeds
                threshold
              </p>
              <div className="flex flex-wrap gap-1">
                <Badge variant="success" className="text-xs">
                  Closed (healthy)
                </Badge>
                <Badge variant="outline" className="text-xs">
                  Threshold: 50%
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
