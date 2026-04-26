import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  label: string;
  value: string | number;
  percent?: string;
  percentTone?: "success" | "warning" | "destructive" | "muted";
  icon: LucideIcon;
  iconTone?: "success" | "info" | "destructive" | "warning" | "muted" | "brand";
}

const toneText: Record<NonNullable<Props["percentTone"]>, string> = {
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
  destructive: "bg-destructive/15 text-destructive",
  muted: "bg-muted text-muted-foreground",
};

const iconBg: Record<NonNullable<Props["iconTone"]>, string> = {
  success: "bg-success/15 text-success",
  info: "bg-brand-blue/15 text-brand-blue",
  destructive: "bg-destructive/15 text-destructive",
  warning: "bg-warning/15 text-warning",
  muted: "bg-muted text-muted-foreground",
  brand: "bg-brand-orange/15 text-brand-orange",
};

export function StatCard({
  label,
  value,
  percent,
  percentTone = "success",
  icon: Icon,
  iconTone = "success",
}: Props) {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-border bg-card p-4">
      <div className="flex items-start justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        {percent && (
          <span className={cn("rounded px-2 py-0.5 text-xs font-semibold", toneText[percentTone])}>
            {percent}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-end justify-between">
        <span className="text-3xl font-bold">{value}</span>
        <div className={cn("flex h-9 w-9 items-center justify-center rounded-full", iconBg[iconTone])}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}
