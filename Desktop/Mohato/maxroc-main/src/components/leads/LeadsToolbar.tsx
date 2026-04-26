import { Calendar, Download, FileText, Info, Search, Sheet, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ranges = ["Today", "Yesterday", "Last 7 Days", "This Month", "Last Month", "All Time"];

export function LeadsToolbar() {
  const [active, setActive] = useState("All Time");

  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-orange/15 text-brand-orange">
            <FileText className="h-4 w-4" />
          </span>
          <h2 className="text-base font-semibold">List leads</h2>
          <span className="rounded-md bg-success/20 px-2 py-0.5 text-[11px] font-semibold text-success">
            Total 295
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button className="bg-success text-success-foreground hover:bg-success/90">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          <Button className="bg-info text-info-foreground hover:bg-info/90">
            <Sheet className="mr-2 h-4 w-4" /> Google sheet
          </Button>
          <Button className="bg-warning text-warning-foreground hover:bg-warning/90">
            <Upload className="mr-2 h-4 w-4" /> Import
          </Button>
          <Button className="bg-brand-cyan text-white hover:bg-brand-cyan/90">
            <FileText className="mr-2 h-4 w-4" /> Template
          </Button>
        </div>
      </div>

      {/* Date range chips */}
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

      {/* Search row */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by Id, Phone"
            className="h-12 rounded-xl pl-10"
          />
        </div>
        <Button className="h-12 gap-2 bg-info text-info-foreground hover:bg-info/90">
          <FileText className="h-4 w-4" /> Advanced Search
          <Info className="h-4 w-4 opacity-70" />
        </Button>
        <Button variant="destructive" className="h-12 px-6">
          Reset
        </Button>
        <Button className="h-12 bg-warning px-6 text-warning-foreground hover:bg-warning/90">
          Apply Filters
        </Button>
      </div>

      {/* Filter selects */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-7">
        {["Products", "Items", "Status", "Pay Mode", "Date Type"].map((label) => (
          <Select key={label}>
            <SelectTrigger className="h-12">
              <SelectValue placeholder={label} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
            </SelectContent>
          </Select>
        ))}
        <Button className="col-span-2 h-12 justify-start bg-foreground text-background hover:bg-foreground/90 lg:col-span-2">
          <FileText className="mr-2 h-4 w-4" /> Bulk IDs Filter
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="w-32">
          <Select defaultValue="10">
            <SelectTrigger className="h-12">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button variant="outline" className="h-12 gap-2 border-border">
          <FileText className="h-4 w-4" /> UTMs Filter
        </Button>
      </div>
    </div>
  );
}