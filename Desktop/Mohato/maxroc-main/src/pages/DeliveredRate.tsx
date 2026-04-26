import { Banners } from "@/components/leads/Banners";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardAlerts } from "@/components/dashboard/DashboardAlerts";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import { StatCard } from "@/components/dashboard/StatCard";
import { ManagerCard } from "@/components/dashboard/ManagerCard";
import {
  Truck,
  Activity,
  Package,
  RotateCcw,
  Coins,
  CheckCircle2,
  HandCoins,
  TrendingUp,
  Barcode,
  Bike,
  PlusCircle,
  Wallet,
  ShoppingCart,
  Heart,
  Tag,
} from "lucide-react";

export default function DeliveredRate() {
  return (
    <div className="container space-y-6 py-6">
      <Banners />
      <DashboardHeader title="Delivered Dashboard" />
      <DashboardAlerts />
      <DashboardFilters />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Shipped orders" value={0} icon={Truck} iconTone="success" />
        <StatCard label="Processing orders" value={0} percent="0%" icon={Activity} iconTone="muted" />
        <StatCard label="Delivered orders" value={0} percent="0%" icon={Package} iconTone="info" />
        <StatCard label="Returned orders" value={0} percent="0%" icon={RotateCcw} iconTone="destructive" />

        <StatCard label="Entered leads fees" value="2.5" icon={Coins} iconTone="info" />
        <StatCard label="Confirmed leads fees" value={0} icon={CheckCircle2} iconTone="success" />
        <StatCard label="Delivered leads fees" value={0} icon={HandCoins} iconTone="destructive" />
        <StatCard label="Profits" value="-2.5" icon={TrendingUp} iconTone="success" />

        <StatCard label="Shipping cost" value={0} icon={Barcode} iconTone="muted" />
        <StatCard label="Delivery cost" value={0} icon={Bike} iconTone="info" />
        <StatCard label="VAT" value={0} icon={PlusCircle} iconTone="info" />
        <StatCard label="COD fees" value={0} icon={Wallet} iconTone="success" />

        <StatCard label="Sales" value={0} icon={ShoppingCart} iconTone="info" />
        <StatCard label="Up/Down/Cross sell fees" value={0} icon={Heart} iconTone="destructive" />
        <StatCard label="Total product cost" value={0} icon={Tag} iconTone="muted" />
      </div>

      <ManagerCard />
    </div>
  );
}
