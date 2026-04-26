import {
  ArrowUpDown,
  CreditCard,
  Eye,
  MessageSquare,
  Package,
} from "lucide-react";
import { leads, type LeadStatus } from "@/data/leads";
import { cn } from "@/lib/utils";

function StatusBadge({ status }: { status: LeadStatus }) {
  const styles: Record<LeadStatus, string> = {
    "No Reply": "bg-status-noreply/15 text-status-noreply ring-status-noreply/40",
    Confirmed: "bg-status-confirmed/15 text-status-confirmed ring-status-confirmed/40",
    Wrong: "bg-status-wrong/15 text-status-wrong ring-status-wrong/40",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-0.5 text-xs font-semibold ring-1",
        styles[status],
      )}
    >
      {status}
    </span>
  );
}

const headers = [
  { label: "ID", sortable: true },
  { label: "Calls", sortable: true },
  { label: "Products/Sku/Qty", sortable: false },
  { label: "Phone", sortable: true },
  { label: "Inputs", sortable: false },
  { label: "UTMs", sortable: false },
  { label: "Status", sortable: false },
  { label: "Comments", sortable: false },
  { label: "Call At", sortable: true },
  { label: "Created At", sortable: true },
  { label: "Actions", sortable: false },
];

export function LeadsTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-secondary/60">
            <tr>
              {headers.map((h) => (
                <th
                  key={h.label}
                  className="whitespace-nowrap px-4 py-3 text-center text-xs font-bold uppercase tracking-wide text-foreground"
                >
                  <span className="inline-flex items-center gap-1">
                    {h.label}
                    {h.sortable && (
                      <ArrowUpDown className="h-3 w-3 opacity-60" />
                    )}
                  </span>
                </th>
              ))}
              <th className="w-10 px-2 py-3 text-muted-foreground">⋮</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr
                key={lead.id}
                className="border-t border-border/60 text-center transition hover:bg-secondary/30"
              >
                <td className="px-4 py-3 font-medium text-muted-foreground">
                  {lead.id}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{lead.calls}</td>
                <td className="px-4 py-3">
                  <button className="inline-flex items-center gap-1.5 rounded-md bg-warning px-3 py-1 text-xs font-semibold text-warning-foreground hover:bg-warning/90">
                    {lead.productsCount} Products
                    <Package className="h-3 w-3" />
                  </button>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{lead.phone}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-destructive/20 text-destructive">
                    <CreditCard className="h-3.5 w-3.5" />
                  </span>
                </td>
                <td className="px-4 py-3 font-semibold text-foreground">
                  {lead.utm}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={lead.status} />
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded text-brand-cyan">
                    <MessageSquare className="h-4 w-4" />
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {lead.callAt ?? "—"}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {lead.createdAt}
                </td>
                <td className="px-4 py-3">
                  <button
                    aria-label="View"
                    className="inline-flex h-7 w-7 items-center justify-center rounded text-warning hover:bg-warning/10"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </td>
                <td className="px-2 py-3 text-muted-foreground">⋮</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}