import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface ApiEndpointProps {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  description: string;
  version: "v2" | "v3" | "v3-beta";
  status: "stable" | "beta" | "deprecated";
}

const methodColors: Record<string, string> = {
  GET: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  POST: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  PUT: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  PATCH: "bg-orange-500/15 text-orange-600 dark:text-orange-400",
  DELETE: "bg-red-500/15 text-red-600 dark:text-red-400",
};

export function ApiEndpointCard({
  method,
  path,
  description,
  version,
  status,
}: ApiEndpointProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex min-w-[4.5rem] items-center justify-center rounded-md border px-2 py-1 text-xs font-bold ${methodColors[method]}`}
            >
              {method}
            </span>
            <div>
              <p className="font-mono text-sm font-medium">{path}</p>
              <p className="text-xs text-muted-foreground">{description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {version}
            </Badge>
            <Badge
              variant={
                status === "stable"
                  ? "success"
                  : status === "beta"
                    ? "warning"
                    : "danger"
              }
              className="text-xs"
            >
              {status}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
