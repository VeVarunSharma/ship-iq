"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { StakeholderMapData } from "@/types/dashboard";
import { Users, AlertTriangle } from "lucide-react";

interface StakeholderGraphProps {
  data: StakeholderMapData;
}

const roleColors: Record<string, string> = {
  engineering: "bg-blue-500",
  business: "bg-emerald-500",
  product: "bg-purple-500",
  leadership: "bg-amber-500",
};

export function StakeholderGraph({ data }: StakeholderGraphProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Users className="h-5 w-5" />
            Stakeholder Network
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.nodes.map((node) => (
              <div
                key={node.id}
                className="flex items-start gap-3 rounded-lg border p-3 hover:shadow-sm transition-shadow"
              >
                <div
                  className={`h-3 w-3 rounded-full mt-1.5 ${roleColors[node.role] || "bg-gray-500"}`}
                />
                <div className="flex-1">
                  <p className="font-medium text-sm">{node.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">
                    {node.role} · {node.department}
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {node.recentTopics.map((topic, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center rounded-md bg-muted px-1.5 py-0.5 text-xs"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                  <div className="mt-1.5">
                    <div className="flex items-center gap-1">
                      <div className="h-1.5 flex-1 rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${node.engagementScore}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-muted-foreground">
                        {node.engagementScore}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
            {Object.entries(roleColors).map(([role, color]) => (
              <span key={role} className="flex items-center gap-1.5 capitalize">
                <span className={`h-2 w-2 rounded-full ${color}`} />
                {role}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            Engagement Gaps
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.gaps.length > 0 ? (
            <div className="space-y-3">
              {data.gaps.map((gap, i) => (
                <div
                  key={i}
                  className="rounded-md border border-amber-500/20 bg-amber-500/5 p-3"
                >
                  <p className="font-medium text-sm">{gap.area}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {gap.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No engagement gaps detected.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Relationships</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {data.edges.map((edge, i) => {
              const source = data.nodes.find((n) => n.id === edge.source);
              const target = data.nodes.find((n) => n.id === edge.target);
              if (!source || !target) return null;

              return (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span className="font-medium">{source.name}</span>
                  <span className="text-muted-foreground">↔</span>
                  <span className="font-medium">{target.name}</span>
                  <span className="text-xs text-muted-foreground ml-auto">
                    {edge.context}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
