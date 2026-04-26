import { Copy, ExternalLink, Mail, User2 } from "lucide-react";

export function ManagerCard() {
  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <User2 className="h-4 w-4 text-brand-orange" />
        <span className="text-sm font-semibold">Manager's information</span>
      </div>
      <div className="flex flex-col items-center gap-6 p-6 sm:flex-row sm:items-center sm:gap-10">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <User2 className="h-8 w-8" />
          </div>
          <div className="mt-3 text-sm font-semibold">imad amjahdi</div>
          <div className="text-xs text-muted-foreground">MAXROC</div>
          <div className="text-xs text-muted-foreground">Manager</div>
        </div>

        <div className="flex flex-1 items-center justify-between gap-3 rounded-md border border-border bg-secondary/50 px-4 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-destructive/15 text-destructive">
              <Mail className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Email Address
              </div>
              <div className="truncate text-sm font-medium">imadamjahdi@maxroc.com</div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
              <ExternalLink className="h-4 w-4" />
            </button>
            <button className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
              <Copy className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
