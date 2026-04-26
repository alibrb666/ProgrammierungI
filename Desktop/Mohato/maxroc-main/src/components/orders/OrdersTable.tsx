import { ArrowUpDown, Eye, Package } from "lucide-react";
import { orders, type Order, type OrderStatus, type TrackingStep } from "@/data/orders";
import { cn } from "@/lib/utils";

function StatusPill({ status }: { status: OrderStatus }) {
  const styles: Record<OrderStatus, string> = {
    Shipped: "bg-info/20 text-info",
    Pending: "bg-warning/20 text-warning",
    Delivered: "bg-success/20 text-success",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-3 py-1 text-xs font-semibold",
        styles[status],
      )}
    >
      {status}
    </span>
  );
}

function TrackingDots({ steps }: { steps: TrackingStep[] }) {
  const dotColor = (step: TrackingStep) => {
    if (step.state !== "done") return "bg-muted text-muted-foreground ring-border";
    if (step.label === "Shipped") return "bg-info text-info-foreground ring-info/40";
    if (step.label === "Delivered") return "bg-success text-success-foreground ring-success/40";
    return "bg-destructive text-destructive-foreground ring-destructive/40";
  };

  return (
    <div className="space-y-1.5 text-left">
      {steps.map((step) => (
        <div key={step.label} className="flex items-center gap-2 text-xs">
          <span
            className={cn(
              "inline-flex h-3.5 w-3.5 shrink-0 rounded-full ring-2 ring-offset-1 ring-offset-card",
              dotColor(step),
            )}
          />
          <span className="w-16 font-medium text-muted-foreground">{step.label}</span>
          {step.date ? (
            <span className="rounded bg-info/20 px-1.5 py-0.5 text-[10px] font-semibold text-info">
              {step.date}
            </span>
          ) : (
            <span className="text-muted-foreground">—</span>
          )}
        </div>
      ))}
    </div>
  );
}

const headers: { label: string; sortable?: boolean; align?: "left" | "center" }[] = [
  { label: "Reference", sortable: true, align: "left" },
  { label: "Lead ID", sortable: true, align: "left" },
  { label: "Customer", align: "left" },
  { label: "Tracking Dates", align: "left" },
  { label: "Status" },
  { label: "Utms" },
  { label: "Action" },
  { label: "Products/SKU/Qty" },
  { label: "From / To" },
  { label: "Tracking Status" },
  { label: "Tracking Number" },
  { label: "Total" },
  { label: "Total Weight", sortable: true },
  { label: "Shipping Fees", sortable: true },
  { label: "Delivery Fees" },
  { label: "Created At", sortable: true },
  { label: "Last Update" },
  { label: "Actions" },
];

function OrderRow({ order }: { order: Order }) {
  return (
    <tr className="border-t border-border/60 align-middle text-sm transition hover:bg-secondary/30">
      <td className="whitespace-nowrap px-4 py-4 font-medium text-muted-foreground">
        {order.reference}
      </td>
      <td className="whitespace-nowrap px-4 py-4 font-semibold text-info">{order.leadId}</td>
      <td className="px-4 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-foreground">
            {order.customer.initials}
          </span>
          <div className="min-w-0 text-left">
            <div className="truncate font-medium text-foreground">{order.customer.name}</div>
            <div className="text-xs text-info">{order.customer.phone}</div>
            <div className="truncate text-[11px] uppercase text-muted-foreground">
              {order.customer.location}
            </div>
          </div>
        </div>
      </td>
      <td className="px-4 py-4">
        <TrackingDots steps={order.tracking} />
      </td>
      <td className="px-4 py-4 text-center">
        <StatusPill status={order.status} />
      </td>
      <td className="px-4 py-4 text-center text-xs text-muted-foreground">{order.utm}</td>
      <td className="px-4 py-4 text-center text-xs text-muted-foreground">{order.action}</td>
      <td className="px-4 py-4 text-center">
        <button className="inline-flex items-center gap-1.5 rounded-md bg-warning px-3 py-1 text-xs font-semibold text-warning-foreground hover:bg-warning/90">
          {order.productsCount} Products
          <Package className="h-3 w-3" />
        </button>
      </td>
      <td className="whitespace-nowrap px-4 py-4 text-center text-xs text-muted-foreground">
        {order.fromTo}
      </td>
      <td className="px-4 py-4 text-center text-xs font-medium text-foreground">
        {order.trackingStatus}
      </td>
      <td className="px-4 py-4 text-center text-xs text-muted-foreground">{order.trackingNumber}</td>
      <td className="px-4 py-4 text-center">
        <div className="font-bold text-foreground">
          {order.total.value} {order.total.currency}
        </div>
        <div className="text-[11px] text-muted-foreground">{order.total.usd}</div>
      </td>
      <td className="px-4 py-4 text-center text-xs text-muted-foreground">{order.totalWeight}</td>
      <td className="px-4 py-4 text-center text-xs text-muted-foreground">{order.shippingFees}</td>
      <td className="px-4 py-4 text-center text-xs text-muted-foreground">{order.deliveryFees}</td>
      <td className="whitespace-nowrap px-4 py-4 text-center text-xs text-muted-foreground">
        {order.createdAt}
      </td>
      <td className="whitespace-nowrap px-4 py-4 text-center text-xs text-muted-foreground">
        {order.lastUpdate}
      </td>
      <td className="px-4 py-4 text-center">
        <button
          aria-label="View"
          className="inline-flex h-7 w-7 items-center justify-center rounded text-warning hover:bg-warning/10"
        >
          <Eye className="h-4 w-4" />
        </button>
      </td>
    </tr>
  );
}

export function OrdersTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-secondary/60">
            <tr>
              {headers.map((h) => (
                <th
                  key={h.label}
                  className={cn(
                    "whitespace-nowrap px-4 py-3 text-xs font-bold uppercase tracking-wide text-foreground",
                    h.align === "left" ? "text-left" : "text-center",
                  )}
                >
                  <span className="inline-flex items-center gap-1">
                    {h.label}
                    {h.sortable && <ArrowUpDown className="h-3 w-3 opacity-60" />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <OrderRow key={order.reference} order={order} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}