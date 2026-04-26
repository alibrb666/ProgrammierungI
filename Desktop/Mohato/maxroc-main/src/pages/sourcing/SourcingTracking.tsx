import { ClipboardList, Search } from "lucide-react";
import { Banners } from "@/components/leads/Banners";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SourcingTracking() {
  return (
    <div className="container space-y-6 py-6">
      <Banners />
      <PageBreadcrumb parent="Sourcing" child="Orders tracking" />

      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center gap-2 border-b border-border p-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-orange/15 text-brand-orange">
            <ClipboardList className="h-4 w-4" />
          </span>
          <h2 className="text-base font-semibold">Sourcing orders tracking</h2>
        </div>

        <div className="space-y-2 p-5">
          <label className="text-sm font-semibold">Order Reference</label>
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[260px]">
              <ClipboardList className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Enter your order reference (e.g., ORD-123456)"
                className="h-12 pl-10"
              />
            </div>
            <Button className="h-12 gap-2 bg-warning px-6 text-warning-foreground hover:bg-warning/90">
              <Search className="h-4 w-4" /> Get status
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
