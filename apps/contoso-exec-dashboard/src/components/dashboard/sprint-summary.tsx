"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { SprintReport } from "@/types/sprint";
import { Rocket, Bug, Wrench, Shield } from "lucide-react";

interface SprintSummaryProps {
  report: SprintReport;
}

export function SprintSummary({ report }: SprintSummaryProps) {
  const categories = [
    {
      icon: Rocket,
      label: "Features",
      count: report.businessValueDelivered.count,
      color: "text-emerald-500",
    },
    {
      icon: Bug,
      label: "Bug Fixes",
      count: report.riskReduction.count,
      color: "text-amber-500",
    },
    {
      icon: Wrench,
      label: "Tech Debt",
      count: report.techDebtAddressed.count,
      color: "text-blue-500",
    },
    {
      icon: Shield,
      label: "Security",
      count: report.securityImprovements.count,
      color: "text-red-500",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Sprint Summary</CardTitle>
          <Badge variant="outline">
            {report.timeRange.days} days · {report.allItems.length} items
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-md bg-muted/50 p-4">
          <p className="text-sm font-medium mb-1">Executive Summary</p>
          <p className="text-sm text-muted-foreground">
            {report.executiveSummary}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {categories.map(({ icon: Icon, label, count, color }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-md border p-3"
            >
              <Icon className={`h-5 w-5 ${color}`} />
              <div>
                <p className="text-2xl font-bold">{count}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {report.whatsNext.length > 0 && (
          <div>
            <p className="text-sm font-medium mb-2">What&apos;s Next</p>
            <ul className="space-y-1">
              {report.whatsNext.map((item, i) => (
                <li key={i} className="text-sm text-muted-foreground">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
