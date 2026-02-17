import { cn } from "@/lib/utils";

interface StatusIndicatorProps {
  status: "healthy" | "degraded" | "down";
  label: string;
  value?: string;
}

export function StatusIndicator({
  status,
  label,
  value,
}: StatusIndicatorProps) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          "h-2.5 w-2.5 rounded-full",
          status === "healthy" && "bg-emerald-500",
          status === "degraded" && "bg-amber-500",
          status === "down" && "bg-red-500",
        )}
      />
      <span className="text-sm">{label}</span>
      {value && (
        <span className="ml-auto text-sm font-medium text-muted-foreground">
          {value}
        </span>
      )}
    </div>
  );
}
