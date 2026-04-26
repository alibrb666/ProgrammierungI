import { TrendingUp, Box, Truck } from "lucide-react";
import { useState } from "react";
import { Banners } from "@/components/leads/Banners";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { DateRangeChips } from "@/components/shared/DateRangeChips";
import { EmptyTable } from "@/components/shared/EmptyTable";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export default function Statistics() {
  const [tab, setTab] = useState<"products" | "cod">("products");

  return (
    <div className="container space-y-6 py-6">
      <Banners />
      <PageBreadcrumb parent="Statistics" child="Statistics List" />

      <div className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-orange/15 text-brand-orange">
            <TrendingUp className="h-4 w-4" />
          </span>
          <h2 className="text-base font-semibold">Statistics</h2>
          <span className="rounded-md bg-success/20 px-2 py-0.5 text-[11px] font-semibold text-success">
            Total 0
          </span>
        </div>

        <div className="flex border-b border-border">
          <button
            onClick={() => setTab("products")}
            className={cn(
              "flex items-center gap-2 border-b-2 px-4 py-2 text-sm font-medium",
              tab === "products"
                ? "border-brand-orange text-brand-orange"
                : "border-transparent text-muted-foreground",
            )}
          >
            <Box className="h-4 w-4" /> List Products
          </button>
          <button
            onClick={() => setTab("cod")}
            className={cn(
              "flex items-center gap-2 border-b-2 px-4 py-2 text-sm font-medium",
              tab === "cod"
                ? "border-brand-orange text-brand-orange"
                : "border-transparent text-muted-foreground",
            )}
          >
            <Truck className="h-4 w-4" /> List COD Drop
          </button>
        </div>

        <DateRangeChips />

        <div className="flex flex-wrap items-center justify-end gap-3">
          <Button variant="destructive" className="h-11 px-6">Reset</Button>
          <Button className="h-11 bg-warning px-6 text-warning-foreground hover:bg-warning/90">
            Apply Filters
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <Select>
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Products" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="25">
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
            { label: "Products" },
            { label: "Leads" },
            { label: "Leads Confirmed" },
            { label: "Leads Delivered" },
            { label: "% Leads Confirmed Rate %" },
            { label: "% Leads Delivered Rate %" },
            { label: "Orders Shipped" },
            { label: "Orders Delivered" },
            { label: "% Orders Delivered Rate %" },
          ]}
        />
      </div>
    </div>
  );
}
