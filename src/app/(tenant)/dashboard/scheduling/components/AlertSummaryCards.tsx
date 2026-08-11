import { AlertTriangle, Clock, ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ScheduleAlerts } from "../data";

type AlertTone = "critical" | "success" | "warning";

const TONE_STYLES: Record<
  AlertTone,
  { bg: string; border: string; iconBg: string; iconText: string; valueText: string; titleText: string }
> = {
  critical: {
    bg: "bg-critical-bg",
    border: "border-critical/15",
    iconBg: "bg-card/70",
    iconText: "text-critical",
    valueText: "text-critical",
    titleText: "text-critical",
  },
  success: {
    bg: "bg-success-bg",
    border: "border-success/15",
    iconBg: "bg-card/70",
    iconText: "text-success",
    valueText: "text-success",
    titleText: "text-success",
  },
  warning: {
    bg: "bg-warning-bg",
    border: "border-warning/15",
    iconBg: "bg-card/70",
    iconText: "text-warning",
    valueText: "text-warning",
    titleText: "text-warning",
  },
};

function AlertCard({
  tone,
  icon,
  title,
  description,
  value,
  valueLabel,
}: {
  tone: AlertTone;
  icon: React.ReactNode;
  title: string;
  description: string;
  value: string | number;
  valueLabel: string;
}) {
  const styles = TONE_STYLES[tone];

  return (
    <div
      className={cn(
        "flex flex-1 items-center justify-between gap-3 rounded-[10px] border p-4",
        styles.bg,
        styles.border,
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-[11px] [&_svg]:size-[18px]",
            styles.iconBg,
            styles.iconText,
          )}
        >
          {icon}
        </span>
        <div className="flex flex-col gap-0.5">
          <span className={cn("font-outfit text-[13.5px] font-bold", styles.titleText)}>
            {title}
          </span>
          <span className="font-outfit text-[12px] text-muted-foreground">
            {description}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end">
        <span className={cn("font-outfit text-[22px] font-bold leading-none", styles.valueText)}>
          {value}
        </span>
        <span className={cn("mt-1 font-outfit text-[10px] font-semibold tracking-wide uppercase opacity-75", styles.valueText)}>
          {valueLabel}
        </span>
      </div>
    </div>
  );
}

export default function AlertSummaryCards({ alerts }: { alerts: ScheduleAlerts }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <AlertCard
        tone="critical"
        icon={<AlertTriangle />}
        title="Understaffing Alert"
        description={alerts.understaffedResidence}
        value={alerts.understaffedShifts}
        valueLabel="Shifts"
      />
      <AlertCard
        tone="success"
        icon={<ShieldCheck />}
        title="Compliance Check"
        description="All mandatory RN roles filled."
        value={`${alerts.complianceCoveredPercent}%`}
        valueLabel="Covered"
      />
      <AlertCard
        tone="warning"
        icon={<Clock />}
        title="Overtime Risk"
        description={`${alerts.overtimeRiskStaff} staff members approaching 40h.`}
        value={alerts.overtimeRiskStaff}
        valueLabel="Staff"
      />
    </div>
  );
}
