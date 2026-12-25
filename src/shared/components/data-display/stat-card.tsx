import * as React from "react";
import { Card } from "@/src/shared/components/ui";
import { cn } from "@/lib/utils";

export function StatCard({
  title,
  value,
  subtitle,
  trend,
  trendPositive = true,
  icon,
  className,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: string;
  trendPositive?: boolean;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("p-5 transition-shadow hover:shadow-sm", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-semibold tracking-tight text-foreground">
            {value}
          </p>
        </div>
        {icon ? (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            {icon}
          </div>
        ) : null}
      </div>
      {subtitle || trend ? (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {trend ? (
            <span
              className={cn(
                "rounded-full px-2 py-0.5 font-medium",
                trendPositive
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-rose-50 text-rose-700",
              )}
            >
              {trend}
            </span>
          ) : null}
          {subtitle ? (
            <span className="text-muted-foreground">{subtitle}</span>
          ) : null}
        </div>
      ) : null}
    </Card>
  );
}
