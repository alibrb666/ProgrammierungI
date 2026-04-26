import { ShoppingBag } from "lucide-react";
import { Banners } from "@/components/leads/Banners";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { SearchRow } from "@/components/shared/SearchRow";
import { EmptyTable } from "@/components/shared/EmptyTable";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ProductsCodDrop() {
  return (
    <div className="container space-y-6 py-6">
      <Banners />
      <PageBreadcrumb parent="COD drop" child="Items" />

      <div className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-orange/15 text-brand-orange">
            <ShoppingBag className="h-4 w-4" />
          </span>
          <h2 className="text-base font-semibold">COD Drop</h2>
        </div>

        <SearchRow placeholder="Search by Id, Name, Sku" />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <Select>
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Projects" />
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
            { label: "Price" },
            { label: "Project" },
            { label: "Stock" },
            { label: "Created At", sortable: true },
            { label: "Actions" },
          ]}
        />
      </div>
    </div>
  );
}
