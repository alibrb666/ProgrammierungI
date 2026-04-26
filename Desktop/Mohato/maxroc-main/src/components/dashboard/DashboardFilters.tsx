import { Calendar, ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const RANGES = ["Today", "Yesterday", "Last 7 Days", "This Month", "Last Month", "All Time"];

export function DashboardFilters() {
  const [active, setActive] = useState("Today");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {RANGES.map((r) => (
          <button
            key={r}
            onClick={() => setActive(r)}
            className={cn(
              "flex items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors",
              active === r
                ? "border-brand-orange bg-brand-orange/20 text-brand-orange"
                : "border-border bg-card text-foreground/80 hover:bg-secondary",
            )}
          >
            <Calendar className="h-4 w-4" />
            {r}
          </button>
        ))}
        <div className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs text-foreground/80">
          <Calendar className="h-3.5 w-3.5" />
          <span>2026-04-25</span>
          <span className="text-muted-foreground">to</span>
          <span>2026-04-25</span>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <button className="rounded-md bg-destructive/80 px-4 py-2 text-sm font-medium text-destructive-foreground hover:bg-destructive">
          Reset
        </button>
        <button className="rounded-md bg-brand-orange px-4 py-2 text-sm font-medium text-white hover:bg-brand-orange/90">
          Apply Filters
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {["Product Type", "My Products", "Cod Drop Product", "Country"].map((label) => (
          <button
            key={label}
            className="flex items-center justify-between rounded-md border border-border bg-card px-3 py-3 text-sm text-muted-foreground hover:bg-secondary"
          >
            <span>{label}</span>
            <ChevronDown className="h-4 w-4" />
          </button>
        ))}
      </div>
    </div>
  );
}
