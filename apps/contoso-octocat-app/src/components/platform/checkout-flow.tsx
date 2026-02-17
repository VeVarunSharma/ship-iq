"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface CheckoutSession {
  id: string;
  customer: string;
  status: "active" | "completed" | "abandoned" | "error";
  step: string;
  progress: number;
  startedAt: string;
  items: number;
  total: string;
}

const sessions: CheckoutSession[] = [
  {
    id: "sess_a1b2c3",
    customer: "Enterprise User #1042",
    status: "active",
    step: "Payment confirmation",
    progress: 75,
    startedAt: "2 min ago",
    items: 3,
    total: "$4,200.00",
  },
  {
    id: "sess_d4e5f6",
    customer: "Enterprise User #887",
    status: "completed",
    step: "Order confirmed",
    progress: 100,
    startedAt: "5 min ago",
    items: 1,
    total: "$12,000.00",
  },
  {
    id: "sess_g7h8i9",
    customer: "Enterprise User #2103",
    status: "active",
    step: "Cart review",
    progress: 25,
    startedAt: "1 min ago",
    items: 7,
    total: "$890.00",
  },
  {
    id: "sess_j0k1l2",
    customer: "Enterprise User #556",
    status: "error",
    step: "Session conflict resolved",
    progress: 50,
    startedAt: "8 min ago",
    items: 2,
    total: "$3,450.00",
  },
  {
    id: "sess_m3n4o5",
    customer: "Enterprise User #1789",
    status: "abandoned",
    step: "Payment entry",
    progress: 50,
    startedAt: "15 min ago",
    items: 4,
    total: "$7,100.00",
  },
];

const statusVariant: Record<
  CheckoutSession["status"],
  "success" | "warning" | "danger" | "default"
> = {
  active: "default",
  completed: "success",
  abandoned: "warning",
  error: "danger",
};

export function CheckoutFlow() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Checkout Sessions</CardTitle>
        <CardDescription>
          Session handler with race condition fix (PR #139)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sessions.map((session) => (
            <div key={session.id} className="space-y-3 rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{session.customer}</p>
                  <p className="text-xs text-muted-foreground">
                    {session.id} · {session.items} items · {session.total}
                  </p>
                </div>
                <Badge variant={statusVariant[session.status]}>
                  {session.status}
                </Badge>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{session.step}</span>
                  <span className="font-medium">{session.progress}%</span>
                </div>
                <Progress value={session.progress} className="h-2" />
              </div>
              <p className="text-xs text-muted-foreground">
                Started {session.startedAt}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
