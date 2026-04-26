import {
  BarChart3,
  ChevronDown,
  CheckCircle2,
  Headphones,
  LineChart,
  LayoutDashboard,
  MapPin,
  ListChecks,
  ShoppingCart,
  Package2,
  MessageSquare,
  Navigation,
  Box,
  Truck as TruckIcon,
  BarChart2,
  Store,
  Star,
  FileText,
  Package,
  ShoppingBag,
  Truck,
  Wallet,
} from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type SubItem = { to: string; label: string; icon: React.ComponentType<{ className?: string }> };

type NavItem = {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  subItems?: SubItem[];
};

const items: NavItem[] = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    subItems: [
      { to: "/dashboard/confirmed-rate", label: "Confirmed Rate", icon: CheckCircle2 },
      { to: "/dashboard/delivered-rate", label: "Delivered Rate", icon: TruckIcon },
    ],
  },
  {
    to: "/sourcing",
    label: "Sourcing",
    icon: Package,
    subItems: [
      { to: "/sourcing/new-request", label: "New Request", icon: MapPin },
      { to: "/sourcing/my-requests", label: "My Requests", icon: ListChecks },
      { to: "/sourcing/my-purchases", label: "My Purchases", icon: ShoppingCart },
      { to: "/sourcing/chat", label: "Chat", icon: MessageSquare },
      { to: "/sourcing/tracking", label: "Tracking", icon: Navigation },
    ],
  },
  { to: "/cod-drop", label: "COD Drop", icon: Truck },
  {
    to: "/products",
    label: "Products",
    icon: ShoppingBag,
    subItems: [
      { to: "/products/my-products", label: "My Products", icon: Package2 },
      { to: "/products/cod-drop", label: "COD Drop", icon: TruckIcon },
      { to: "/products/stocks", label: "Stocks", icon: LineChart },
    ],
  },
  {
    to: "/sales/leads",
    label: "Sales",
    icon: BarChart3,
    subItems: [
      { to: "/sales/leads", label: "Leads", icon: Star },
      { to: "/sales/orders", label: "Orders", icon: ShoppingCart },
      { to: "/sales/tracking", label: "Tracking", icon: Box },
      { to: "/sales/statistics", label: "Statistics", icon: BarChart2 },
      { to: "/sales/stores", label: "Stores", icon: Store },
    ],
  },
  {
    to: "/accounting",
    label: "Accounting",
    icon: Wallet,
    subItems: [
      { to: "/accounting/my-invoices", label: "My Invoices", icon: FileText },
      { to: "/accounting/simulator", label: "Simulator", icon: BarChart2 },
    ],
  },
  { to: "/support", label: "Support", icon: Headphones },
];

export function MainNav() {
  return (
    <nav className="border-b border-border bg-card">
      <div className="container">
        <ul className="-mb-px flex flex-wrap items-center justify-center gap-1 sm:gap-2">
          {items.map((item) => {
            const Icon = item.icon;
            const triggerClasses = ({ isActive }: { isActive: boolean }) =>
              cn(
                "group relative flex items-center gap-2 rounded-t-md px-3 py-3 text-sm font-medium transition-colors sm:px-4",
                isActive
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
              );

            if (item.subItems && item.subItems.length > 0) {
              return (
                <li key={item.to}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className={cn(
                          "group relative flex items-center gap-2 rounded-t-md px-3 py-3 text-sm font-medium transition-colors sm:px-4",
                          "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                          "data-[state=open]:bg-secondary data-[state=open]:text-foreground",
                        )}
                      >
                        <Icon className="h-4 w-4 text-primary transition-colors group-hover:text-accent" />
                        <span>{item.label}</span>
                        <ChevronDown className="h-3 w-3 opacity-60" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="min-w-[12rem]">
                      {item.subItems.map((sub) => {
                        const SubIcon = sub.icon;
                        return (
                          <DropdownMenuItem key={sub.to} asChild>
                            <Link to={sub.to} className="flex items-center gap-2">
                              <SubIcon className="h-4 w-4 text-primary" />
                              <span>{sub.label}</span>
                            </Link>
                          </DropdownMenuItem>
                        );
                      })}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </li>
              );
            }

            return (
              <li key={item.to}>
                <NavLink to={item.to} className={triggerClasses}>
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={cn(
                          "h-4 w-4 transition-colors",
                          isActive ? "text-primary" : "text-primary/70 group-hover:text-accent",
                        )}
                      />
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-gradient-latam" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}