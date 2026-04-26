import { Boxes, Download } from "lucide-react";
import { Banners } from "@/components/leads/Banners";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { DateRangeChips } from "@/components/shared/DateRangeChips";
import { Button } from "@/components/ui/button";
import { History, ArrowDownToLine } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const stocks = [
  {
    project: "MAXROC warehouse - Panama",
    product: "Bluetooth anti-lost device android",
    sku: "SRTFGRANDR",
    qty: 94,
    updated: "2026-04-25 00:12:47",
    created: "2026-04-02 12:26:50",
  },
  {
    project: "MAXROC warehouse - Panama",
    product: "Bluetooth anti-lost device IOS",
    sku: "SRTFGRZND",
    qty: 82,
    updated: "2026-04-24 10:12:44",
    created: "2026-03-24 11:20:38",
  },
  {
    project: "MAXROC warehouse - Panama",
    product: "apoyo al habla lumira",
    sku: "LLPSRM",
    qty: 1,
    updated: "2026-04-16 15:50:03",
    created: "2026-01-22 12:23:45",
  },
  {
    project: "MAXROC warehouse - Panama",
    product: "Bluetooth anti-lost device",
    sku: "SRTFGRZ",
    qty: 7,
    updated: "2026-04-24 18:41:48",
    created: "2026-01-22 11:15:41",
  },
  {
    project: "MAXROC warehouse - Panama",
    product: "2X1 Gafas autoenfoque Vision clara y sin fatiga al instante",
    sku: "NADR2121",
    qty: 0,
    updated: "2026-01-06 17:47:49",
    created: "2026-01-06 17:47:49",
  },
];

export default function Stocks() {
  return (
    <div className="container space-y-6 py-6">
      <Banners />
      <PageBreadcrumb parent="" child="Stocks" />

      <div className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-orange/15 text-brand-orange">
              <Boxes className="h-4 w-4" />
            </span>
            <h2 className="text-base font-semibold">Stocks List</h2>
            <span className="rounded-md bg-success/20 px-2 py-0.5 text-[11px] font-semibold text-success">
              Total 5
            </span>
          </div>
          <Button className="bg-success text-success-foreground hover:bg-success/90">
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
        </div>

        <DateRangeChips />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <Select>
            <SelectTrigger className="h-12">
              <SelectValue placeholder="Products" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
            </SelectContent>
          </Select>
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

        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-secondary/40">
              <tr className="text-left">
                <th className="px-4 py-3 font-semibold">Project</th>
                <th className="px-4 py-3 font-semibold">Product</th>
                <th className="px-4 py-3 font-semibold">SKU</th>
                <th className="px-4 py-3 font-semibold">Quantity</th>
                <th className="px-4 py-3 font-semibold">Updated At</th>
                <th className="px-4 py-3 font-semibold">Created At</th>
                <th className="px-4 py-3 font-semibold">Marketplace Push Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((s, i) => (
                <tr key={i} className="border-t border-border bg-card">
                  <td className="px-4 py-3">{s.project}</td>
                  <td className="px-4 py-3">{s.product}</td>
                  <td className="px-4 py-3 font-mono text-xs">{s.sku}</td>
                  <td className="px-4 py-3 font-semibold">{s.qty}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.updated}</td>
                  <td className="px-4 py-3 text-muted-foreground">{s.created}</td>
                  <td className="px-4 py-3">
                    <span className="text-success">Can Push</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="rounded-md p-1.5 text-info hover:bg-info/10">
                        <History className="h-4 w-4" />
                      </button>
                      <button className="rounded-md p-1.5 text-success hover:bg-success/10">
                        <ArrowDownToLine className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
