import StatCard, { StatLabel } from "@/components/shared/StatCard";
import { AlertTriangle, CheckCircle2, Clock, Ticket } from "lucide-react";
import { useMemo } from "react";
import type { Ticket as TicketRecord } from "../data";

interface StatMeta {
  id: string;
  label: string;
  icon: typeof Ticket;
  iconBg: string;
  iconColor: string;
  trendLabel: string;
  trendBg: string;
  trendColor: string;
}

const STATS_META: StatMeta[] = [
  {
    id: "open",
    label: "Open Tickets",
    icon: Ticket,
    iconBg: "#EEF1F5",
    iconColor: "#61758D",
    trendLabel: "+6",
    trendBg: "#EEF1F5",
    trendColor: "#1E3A5F",
  },
  {
    id: "in-progress",
    label: "In Progress",
    icon: Clock,
    iconBg: "#EEF3FA",
    iconColor: "#3A6488",
    trendLabel: "Active",
    trendBg: "#EEF1F5",
    trendColor: "#1E3A5F",
  },
  {
    id: "critical",
    label: "Critical / SLA Risk",
    icon: AlertTriangle,
    iconBg: "#FBEAEA",
    iconColor: "#C0392B",
    trendLabel: "Urgent",
    trendBg: "#FBEAEA",
    trendColor: "#C0392B",
  },
  {
    id: "resolved",
    label: "Resolved This Week",
    icon: CheckCircle2,
    iconBg: "#E9F5EE",
    iconColor: "#2E8C58",
    trendLabel: "+12%",
    trendBg: "#E9F5EE",
    trendColor: "#2E8C58",
  },
];

export interface TicketStatsRowProps {
  tickets: TicketRecord[];
}

export default function TicketStatsRow({ tickets }: TicketStatsRowProps) {
  const counts = useMemo(
    () => ({
      open: tickets.filter((t) => t.status === "Open").length,
      "in-progress": tickets.filter((t) => t.status === "In Progress").length,
      critical: tickets.filter(
        (t) => t.priority === "Critical" && t.status !== "Closed",
      ).length,
      resolved: tickets.filter((t) => t.status === "Closed").length,
    }),
    [tickets],
  );

  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
      {STATS_META.map((stat) => (
        <StatCard
          key={stat.id}
          top={
            <div className="flex items-center justify-between gap-2">
              <span
                className="flex size-9 items-center justify-center rounded-[11px]"
                style={{ backgroundColor: stat.iconBg, color: stat.iconColor }}
              >
                <stat.icon size={17} />
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                style={{
                  backgroundColor: stat.trendBg,
                  color: stat.trendColor,
                }}
              >
                {stat.trendLabel}
              </span>
            </div>
          }
          value={counts[stat.id as keyof typeof counts]}
          bottom={<StatLabel>{stat.label}</StatLabel>}
        />
      ))}
    </div>
  );
}
