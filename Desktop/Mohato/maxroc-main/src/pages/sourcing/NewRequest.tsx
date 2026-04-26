import { AlertTriangle } from "lucide-react";
import { Banners } from "@/components/leads/Banners";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";

export default function NewRequest() {
  return (
    <div className="container space-y-6 py-6">
      <Banners />
      <PageBreadcrumb parent="Sourcing" child="Request" />

      <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
        <h2 className="mb-4 text-base font-semibold">Sourcing request</h2>
        <div className="flex items-center gap-3 rounded-lg bg-warning/15 p-4 ring-1 ring-warning/30">
          <AlertTriangle className="h-5 w-5 shrink-0 text-warning" />
          <p className="text-sm font-semibold text-warning">
            Please contact your account manager for any future sourcing requests.
          </p>
        </div>
      </div>
    </div>
  );
}
