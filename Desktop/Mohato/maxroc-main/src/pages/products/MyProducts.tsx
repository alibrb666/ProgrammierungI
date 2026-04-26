import { ShoppingCart, Download, PlayCircle } from "lucide-react";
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

export default function MyProducts() {
  return (
    <div className="container space-y-6 py-6">
      <Banners />
      <PageBreadcrumb parent="Products" child="Products List" />

      <div className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-orange/15 text-brand-orange">
              <ShoppingCart className="h-4 w-4" />
            </span>
            <h2 className="text-base font-semibold">Products List</h2>
            <span className="rounded-md bg-success/20 px-2 py-0.5 text-[11px] font-semibold text-success">
              Total 0
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button className="bg-foreground text-background hover:bg-foreground/90">
              <PlayCircle className="mr-2 h-4 w-4 text-brand-orange" /> Product Information
            </Button>
            <Button className="bg-success text-success-foreground hover:bg-success/90">
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>
          </div>
        </div>

        <DateRangeChips />
        <SearchRow placeholder="Search by Id, Sku, Name" />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <Select>
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Status" />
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
            { label: "Product" },
            { label: "URL" },
            { label: "Price" },
            { label: "Status" },
            { label: "Created At", sortable: true },
            { label: "Actions" },
          ]}
        />
      </div>
    </div>
  );
}
