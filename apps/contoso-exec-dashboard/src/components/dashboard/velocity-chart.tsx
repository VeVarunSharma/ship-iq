"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { SprintVelocityPoint } from "@/types/sprint";

interface VelocityChartProps {
  data: SprintVelocityPoint[];
}

export function VelocityChart({ data }: VelocityChartProps) {
  const chartData = data.map((point) => ({
    name: point.sprintLabel,
    Features: point.features,
    "Bug Fixes": point.bugFixes,
    "Tech Debt": point.techDebt,
    total: point.prsDelivered,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Delivery Velocity</CardTitle>
      </CardHeader>
      <CardContent>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="name" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar
                dataKey="Features"
                fill="hsl(var(--chart-2))"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="Bug Fixes"
                fill="hsl(var(--chart-4))"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="Tech Debt"
                fill="hsl(var(--chart-1))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-[300px] text-muted-foreground">
            No velocity data available yet. Run sprint reports to populate this
            chart.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
