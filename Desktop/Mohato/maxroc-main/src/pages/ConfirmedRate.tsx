import { Banners } from "@/components/leads/Banners";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardAlerts } from "@/components/dashboard/DashboardAlerts";
import { DashboardFilters } from "@/components/dashboard/DashboardFilters";
import { StatCard } from "@/components/dashboard/StatCard";
import { ManagerCard } from "@/components/dashboard/ManagerCard";
import {
  ListChecks,
  Sparkles,
  CheckCircle2,
  Tag,
  Hourglass,
  PhoneOff,
  Ban,
  XCircle,
  Clock,
  CalendarClock,
} from "lucide-react";

export default function ConfirmedRate() {
  return (
    <div className="container space-y-6 py-6">
      <Banners />
      <DashboardHeader title="Confirmed Dashboard" />
      <DashboardAlerts />
      <DashboardFilters />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total leads" value={5} icon={ListChecks} iconTone="success" />
        <StatCard label="New leads" value={0} percent="0%" icon={Sparkles} iconTone="brand" />
        <StatCard label="Confirmed leads" value={0} percent="0%" icon={CheckCircle2} iconTone="info" />
        <StatCard label="Cancelled price leads" value={0} percent="0%" icon={Tag} iconTone="muted" />

        <StatCard label="Processing leads" value={0} percent="0%" icon={Hourglass} iconTone="destructive" />
        <StatCard label="No reply leads" value={5} percent="100%" percentTone="warning" icon={PhoneOff} iconTone="muted" />
        <StatCard label="Cancelled leads" value={0} percent="0%" icon={Ban} iconTone="destructive" />
        <StatCard label="Wrong leads" value={0} percent="0%" icon={XCircle} iconTone="muted" />

        <StatCard label="Expired leads" value={0} percent="0%" icon={Clock} iconTone="success" />
        <StatCard label="Call later scheduled leads" value={0} percent="0%" icon={CalendarClock} iconTone="info" />
      </div>

      <ManagerCard />
    </div>
  );
}
