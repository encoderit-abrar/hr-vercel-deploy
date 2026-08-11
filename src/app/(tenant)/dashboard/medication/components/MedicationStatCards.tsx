import { AlertTriangle, CalendarClock, CheckCircle2, Percent } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import { cn } from "@/lib/utils";
import type { MedicationStats } from "../data";

type Tone = "info" | "success" | "critical" | "purple";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string; trend: string }> = {
  info: { iconBg: "bg-secondary/10", iconText: "text-secondary", trend: "text-muted-foreground" },
  success: { iconBg: "bg-success-bg", iconText: "text-success", trend: "text-success" },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical", trend: "text-critical" },
  purple: { iconBg: "bg-[#F1EAFE]", iconText: "text-[#7656D6]", trend: "text-muted-foreground" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof CalendarClock }) {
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

export default function MedicationStatCards({ stats }: { stats: MedicationStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        top={<StatIcon tone="info" icon={CalendarClock} />}
        value={stats.scheduledToday}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Scheduled Today</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">
              across all residences
            </span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="success" icon={CheckCircle2} />}
        value={stats.administered}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Administered</StatLabel>
            <span className={cn("font-outfit text-[12px] font-semibold", TONE_STYLES.success.trend)}>
              completed on time
            </span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="critical" icon={AlertTriangle} />}
        value={stats.missedOverdue}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Missed / Overdue</StatLabel>
            <span className={cn("font-outfit text-[12px] font-semibold", TONE_STYLES.critical.trend)}>
              requires follow-up
            </span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="purple" icon={Percent} />}
        value={stats.complianceRate}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Compliance Rate</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">
              today&apos;s adherence
            </span>
          </div>
        }
      />
    </div>
  );
}
