"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

interface PaymentTransaction {
  id: string;
  customer: string;
  amount: string;
  status: "completed" | "pending" | "failed" | "retrying";
  method: string;
  timestamp: string;
  retries?: number;
}

const transactions: PaymentTransaction[] = [
  {
    id: "txn_9f8e7d",
    customer: "Acme Corp",
    amount: "$12,450.00",
    status: "completed",
    method: "ACH Transfer",
    timestamp: "2026-02-16 09:42:13",
  },
  {
    id: "txn_6c5b4a",
    customer: "TechStart Inc",
    amount: "$3,200.00",
    status: "completed",
    method: "Credit Card",
    timestamp: "2026-02-16 09:38:07",
  },
  {
    id: "txn_3a2b1c",
    customer: "GlobalBank",
    amount: "$87,500.00",
    status: "retrying",
    method: "Wire Transfer",
    timestamp: "2026-02-16 09:35:22",
    retries: 2,
  },
  {
    id: "txn_0d9e8f",
    customer: "Innovate LLC",
    amount: "$1,875.00",
    status: "completed",
    method: "Credit Card",
    timestamp: "2026-02-16 09:31:45",
  },
  {
    id: "txn_7g6h5i",
    customer: "DataFlow Systems",
    amount: "$24,000.00",
    status: "pending",
    method: "ACH Transfer",
    timestamp: "2026-02-16 09:28:11",
  },
  {
    id: "txn_4j3k2l",
    customer: "CloudNine SaaS",
    amount: "$6,750.00",
    status: "failed",
    method: "Credit Card",
    timestamp: "2026-02-16 09:22:59",
    retries: 3,
  },
];

const statusVariant: Record<
  PaymentTransaction["status"],
  "success" | "warning" | "danger" | "secondary"
> = {
  completed: "success",
  pending: "warning",
  failed: "danger",
  retrying: "secondary",
};

export function PaymentTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
        <CardDescription>
          Payment processing pipeline with retry logic (PR #142)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {transactions.map((txn) => (
            <div
              key={txn.id}
              className="flex items-center justify-between rounded-lg border p-3"
            >
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-sm font-medium">{txn.customer}</p>
                  <p className="text-xs text-muted-foreground">
                    {txn.id} · {txn.method}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-semibold">{txn.amount}</p>
                  <p className="text-xs text-muted-foreground">
                    {txn.timestamp}
                  </p>
                </div>
                <Badge variant={statusVariant[txn.status]}>
                  {txn.status}
                  {txn.retries !== undefined && ` (${txn.retries}x)`}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
