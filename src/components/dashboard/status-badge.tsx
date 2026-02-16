import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { GoalStatus } from "@/types/goals";

interface StatusBadgeProps {
  status: GoalStatus;
  className?: string;
}

const statusConfig: Record<
  GoalStatus,
  { label: string; variant: "success" | "warning" | "danger" | "default" }
> = {
  "on-track": { label: "On Track", variant: "success" },
  "at-risk": { label: "At Risk", variant: "warning" },
  blocked: { label: "Blocked", variant: "danger" },
  completed: { label: "Completed", variant: "default" },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <Badge variant={config.variant} className={cn(className)}>
      {config.label}
    </Badge>
  );
}
