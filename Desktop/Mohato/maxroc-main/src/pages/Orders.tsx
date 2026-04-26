import { Banners } from "@/components/leads/Banners";
import { LeadsPagination } from "@/components/leads/LeadsPagination";
import { OrdersTable } from "@/components/orders/OrdersTable";
import { OrdersToolbar } from "@/components/orders/OrdersToolbar";

export default function Orders() {
  return (
    <div className="container space-y-6 py-6">
      <Banners />

      <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">Orders</span>
        <span>/</span>
        <span>Orders List</span>
      </div>

      <OrdersToolbar />
      <OrdersTable />
      <LeadsPagination />
    </div>
  );
}