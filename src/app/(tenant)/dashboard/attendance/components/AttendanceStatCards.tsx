import { AlertTriangle, Clock, ClockAlert, TimerReset, UserCheck } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import { cn } from "@/lib/utils";
import type { AttendanceStats } from "../data";

type Tone = "success" | "warning" | "critical" | "purple" | "secondary";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string; trend: string }> = {
  success: { iconBg: "bg-success-bg", iconText: "text-success", trend: "text-success" },
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning", trend: "text-muted-foreground" },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical", trend: "text-critical" },
  purple: { iconBg: "bg-[#F1EAFE]", iconText: "text-[#7656D6]", trend: "text-muted-foreground" },
  secondary: { iconBg: "bg-secondary/10", iconText: "text-secondary", trend: "text-secondary" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof Clock }) {
  const styles = TONE_STYLES[tone];
  return (
    <span
      className={cn(
        "flex size-9 items-center justify-center rounded-[11px]",
        styles.iconBg,
        styles.iconText,
      )}
    >
      <Icon size={17} />
    </span>
  );
}

export default function AttendanceStatCards({ stats }: { stats: AttendanceStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-5">
      <StatCard
        top={<StatIcon tone="success" icon={UserCheck} />}
        value={stats.clockedInNow}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Clocked In Now</StatLabel>
            <span className={cn("font-outfit text-[12px] font-semibold", TONE_STYLES.success.trend)}>
              {stats.clockedInTrend}
            </span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="warning" icon={ClockAlert} />}
        value={stats.lateClockIns}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Late Clock-Ins</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">Today so far</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="critical" icon={AlertTriangle} />}
        value={stats.missedShifts}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Missed Shifts</StatLabel>
            <span className={cn("font-outfit text-[12px] font-semibold", TONE_STYLES.critical.trend)}>
              Requires immediate attention
            </span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="purple" icon={Clock} />}
        value={stats.overtimeHours}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Overtime Hours</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">This pay period</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="secondary" icon={TimerReset} />}
        value={stats.pendingCorrections}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Pending Corrections</StatLabel>
            <span className={cn("font-outfit text-[12px] font-semibold", TONE_STYLES.secondary.trend)}>
              Admin review required
            </span>
          </div>
        }
      />
    </div>
  );
}
