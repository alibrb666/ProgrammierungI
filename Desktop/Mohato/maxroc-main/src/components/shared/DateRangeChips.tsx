import { Calendar } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const ranges = ["Today", "Yesterday", "Last 7 Days", "This Month", "Last Month", "All Time"];

export function DateRangeChips() {
  const [active, setActive] = useState("All Time");

  return (
    <div className="flex flex-wrap items-center gap-2">
      {ranges.map((r) => (
        <button
          key={r}
          onClick={() => setActive(r)}
          className={cn(
            "flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium transition",
            active === r
              ? "border-primary bg-primary/10 text-foreground"
              : "text-muted-foreground hover:bg-secondary",
          )}
        >
          <Calendar className="h-4 w-4" />
          {r}
        </button>
      ))}
      <div className="flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm text-muted-foreground">
        <Calendar className="h-4 w-4" />
        <input
          placeholder="Start date"
          className="w-24 bg-transparent outline-none placeholder:text-muted-foreground"
        />
        <span className="text-xs">to</span>
        <input
          placeholder="End date"
          className="w-24 bg-transparent outline-none placeholder:text-muted-foreground"
        />
      </div>
    </div>
  );
}
