import { Ban, Car, CalendarCheck, CalendarClock, CheckCircle2, Users } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import { cn } from "@/lib/utils";
import type { AppointmentStats } from "../data";

type Tone = "warning" | "success" | "secondary" | "purple" | "critical";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string }> = {
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning" },
  success: { iconBg: "bg-success-bg", iconText: "text-success" },
  secondary: { iconBg: "bg-secondary/10", iconText: "text-secondary" },
  purple: { iconBg: "bg-[#F1EAFE] dark:bg-[#241c3b]", iconText: "text-[#7656D6] dark:text-[#9b85e0]" },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof Users }) {
  const styles = TONE_STYLES[tone];
  return (
    <span className={cn("flex size-9 items-center justify-center rounded-[11px]", styles.iconBg, styles.iconText)}>
      <Icon size={17} />
    </span>
  );
}

export default function AppointmentStatCards({ stats }: { stats: AppointmentStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <StatCard
        top={<StatIcon tone="warning" icon={CalendarClock} />}
        value={stats.pendingRequests}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Pending Requests</StatLabel>
            <span className="font-outfit text-[12px] font-semibold text-warning">Needs review</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="success" icon={CheckCircle2} />}
        value={stats.approvedToday}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Approved Today</StatLabel>
            <span className="font-outfit text-[12px] font-semibold text-success">{stats.approvedTodayTrend}</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="secondary" icon={CalendarClock} />}
        value={stats.rescheduleRequests}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Reschedule Requests</StatLabel>
            <span className="font-outfit text-[12px] font-semibold text-secondary">Awaiting your input</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="purple" icon={CalendarCheck} />}
        value={stats.upcomingFamilyVisits}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Upcoming Family Visits</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">Next 7 days</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="critical" icon={Ban} />}
        value={stats.cancelledOrRejected}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Cancelled / Rejected</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">This period</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="secondary" icon={Car} />}
        value={`${stats.assignedStaff} / ${stats.assignedTransport}`}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Assigned Staff / Transport</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">Today</span>
          </div>
        }
      />
    </div>
  );
}
