import { Layers, Headphones, CalendarPlus, CalendarClock, CalendarCheck, CalendarX } from "lucide-react";
import { Banners } from "@/components/leads/Banners";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { DateRangeChips } from "@/components/shared/DateRangeChips";
import { SearchRow } from "@/components/shared/SearchRow";
import { EmptyTable } from "@/components/shared/EmptyTable";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const tickets = [
  { label: "New", icon: CalendarPlus, bg: "bg-success/10 border-success/30", icon_color: "text-success" },
  { label: "Processing", icon: CalendarClock, bg: "bg-warning/10 border-warning/30", icon_color: "text-warning" },
  { label: "Processed", icon: CalendarCheck, bg: "bg-info/10 border-info/30", icon_color: "text-info" },
  { label: "Cancelled", icon: CalendarX, bg: "bg-destructive/10 border-destructive/30", icon_color: "text-destructive" },
];

export default function MyRequests() {
  return (
    <div className="container space-y-6 py-6">
      <Banners />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tickets.map((t) => {
          const Icon = t.icon;
          return (
            <div
              key={t.label}
              className={`flex items-center justify-between rounded-xl border p-4 ${t.bg}`}
            >
              <div>
                <p className="text-xs text-muted-foreground">Sourcing tickets</p>
                <p className="text-base font-semibold">{t.label}</p>
              </div>
              <Icon className={`h-7 w-7 ${t.icon_color}`} />
            </div>
          );
        })}
      </div>

      <PageBreadcrumb parent="Requests" child="Requests List" />

      <div className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-orange/15 text-brand-orange">
              <Layers className="h-4 w-4" />
            </span>
            <h2 className="text-base font-semibold">New Requests</h2>
            <span className="rounded-md bg-success/20 px-2 py-0.5 text-[11px] font-semibold text-success">
              Total 0
            </span>
          </div>
          <Button className="bg-warning text-warning-foreground hover:bg-warning/90">
            <Headphones className="mr-2 h-4 w-4" /> Support
          </Button>
        </div>

        <DateRangeChips />
        <SearchRow placeholder="Search by Id, Reference" />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <Select>
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Countries" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="10">
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Per Page" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <EmptyTable
          columns={[
            { label: "Reference", sortable: true },
            { label: "Status" },
            { label: "Agent" },
            { label: "Source" },
            { label: "Created At", sortable: true },
            { label: "Updated At", sortable: true },
            { label: "Actions" },
          ]}
        />
      </div>
    </div>
  );
}
