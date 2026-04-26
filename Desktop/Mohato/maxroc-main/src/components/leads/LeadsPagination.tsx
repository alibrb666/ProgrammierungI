import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export function LeadsPagination() {
  const [active, setActive] = useState(1);
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 py-2">
      <button className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary">
        <ChevronLeft className="h-4 w-4" />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => setActive(p)}
          className={cn(
            "flex h-9 min-w-9 items-center justify-center rounded-md px-3 text-sm font-medium transition",
            active === p
              ? "bg-warning text-warning-foreground"
              : "text-muted-foreground hover:bg-secondary",
          )}
        >
          {p}
        </button>
      ))}
      <span className="px-2 text-muted-foreground">...</span>
      <button
        onClick={() => setActive(30)}
        className={cn(
          "flex h-9 min-w-9 items-center justify-center rounded-md px-3 text-sm font-medium transition",
          active === 30
            ? "bg-warning text-warning-foreground"
            : "text-muted-foreground hover:bg-secondary",
        )}
      >
        30
      </button>
      <button className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary">
        <ChevronRight className="h-4 w-4" />
      </button>

      <div className="ml-3 flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Go to page:</span>
        <Input className="h-9 w-20" />
        <Button className="h-9 bg-warning text-warning-foreground hover:bg-warning/90">
          GO
        </Button>
      </div>
    </div>
  );
}