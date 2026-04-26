import { Banners } from "@/components/leads/Banners";
import { LeadsToolbar } from "@/components/leads/LeadsToolbar";
import { LeadsTable } from "@/components/leads/LeadsTable";
import { LeadsPagination } from "@/components/leads/LeadsPagination";

export default function Leads() {
  return (
    <div className="container space-y-6 py-6">
      <Banners />

      <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">Leads</span>
        <span>/</span>
        <span>Leads List</span>
      </div>

      <LeadsToolbar />
      <LeadsTable />
      <LeadsPagination />
    </div>
  );
}