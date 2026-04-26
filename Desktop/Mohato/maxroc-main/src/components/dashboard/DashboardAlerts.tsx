import { AlertCircle, Trash2 } from "lucide-react";

export function DashboardAlerts() {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3 rounded-md border-l-4 border-destructive bg-destructive/10 p-4">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
        <p className="text-sm text-foreground">
          <span className="font-bold text-destructive">Dear Customer</span> - Your account's security
          has been enhanced with the addition of 2FA. Please proceed to activate it by{" "}
          <a href="#" className="text-brand-cyan underline hover:text-brand-cyan/80">
            clicking on this link.
          </a>
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-md border-l-4 border-warning bg-warning/10 p-4">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
        <p className="text-sm text-foreground">
          <span className="font-bold">Note:</span> Dashboard stats are refreshed every 30 minutes.
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-orange/15 text-brand-orange">
              <AlertCircle className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold">Low stock alerts</div>
              <div className="text-xs text-muted-foreground">Latest inventory warnings</div>
            </div>
          </div>
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-destructive px-2 text-xs font-bold text-destructive-foreground">
            2
          </span>
        </div>

        <div className="max-h-44 overflow-y-auto">
          {[
            { code: "SRTFGRANDR", date: "Apr 25, 2026, 12:12 AM" },
            { code: "SRTFGRZND", date: "Apr 25, 2026, 12:12 AM" },
          ].map((s) => (
            <div
              key={s.code}
              className="flex items-start justify-between border-b border-border/50 px-4 py-3 last:border-0"
            >
              <div>
                <div className="text-sm font-semibold">Low inventory</div>
                <div className="text-xs text-muted-foreground">
                  The stock for this product{" "}
                  <a href="#" className="text-brand-cyan underline">
                    ({s.code})
                  </a>{" "}
                  is running low.
                </div>
                <div className="mt-1 text-[11px] text-muted-foreground">{s.date}</div>
              </div>
              <button className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
