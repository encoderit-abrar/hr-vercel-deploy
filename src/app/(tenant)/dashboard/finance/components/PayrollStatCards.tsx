import { Clock, DollarSign, Receipt, TrendingUp, UserCheck, Users2, Wallet } from "lucide-react";

import Card from "@/components/shared/Card";
import { cn } from "@/lib/utils";
import type { PayrollStats } from "../data";

function formatCurrency(value: number): string {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

type Tone = "secondary" | "success" | "warning" | "critical" | "purple";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string }> = {
  secondary: { iconBg: "bg-secondary/10", iconText: "text-secondary" },
  success: { iconBg: "bg-success-bg", iconText: "text-success" },
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning" },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical" },
  purple: { iconBg: "bg-[#F1EAFE] dark:bg-[#241c3b]", iconText: "text-[#7656D6] dark:text-[#9b85e0]" },
};

function KpiIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof Wallet }) {
  const styles = TONE_STYLES[tone];
  return (
    <span className={cn("flex size-8 items-center justify-center rounded-[10px]", styles.iconBg, styles.iconText)}>
      <Icon size={15} />
    </span>
  );
}

function KpiCard({
  tone,
  icon,
  value,
  label,
  note,
  noteClassName,
}: {
  tone: Tone;
  icon: typeof Wallet;
  value: string;
  label: string;
  note: string;
  noteClassName?: string;
}) {
  return (
    <Card padding="p-4" className="gap-2">
      <KpiIcon tone={tone} icon={icon} />
      <span className="font-outfit text-[19px] font-bold text-primary-navy-dark">{value}</span>
      <div className="flex flex-col gap-0.5">
        <span className="font-outfit text-[12px] text-muted-foreground">{label}</span>
        <span className={cn("font-outfit text-[11px] font-semibold text-muted-foreground", noteClassName)}>
          {note}
        </span>
      </div>
    </Card>
  );
}

export default function PayrollStatCards({ stats }: { stats: PayrollStats }) {
  return (
    <div className="grid grid-cols-2 gap-[15px] sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
      <KpiCard
        tone="secondary"
        icon={Wallet}
        value={formatCurrency(stats.totalPayroll)}
        label="Total Payroll This Period"
        note={stats.payPeriodLabel}
      />
      <KpiCard
        tone="success"
        icon={Clock}
        value={stats.staffHours.toLocaleString()}
        label="Staff Hours"
        note={stats.staffHoursTrend}
        noteClassName="text-success"
      />
      <KpiCard
        tone="warning"
        icon={TrendingUp}
        value={formatCurrency(stats.overtimeCost)}
        label="Overtime Cost"
        note={stats.overtimeCostTrend}
        noteClassName="text-warning"
      />
      <KpiCard
        tone="critical"
        icon={UserCheck}
        value={String(stats.pendingApprovals)}
        label="Pending Approvals"
        note="Requires review"
        noteClassName="text-critical"
      />
      <KpiCard
        tone="secondary"
        icon={Receipt}
        value={formatCurrency(stats.reimbursements)}
        label="Reimbursements"
        note="This period"
      />
      <KpiCard
        tone="purple"
        icon={Users2}
        value={formatCurrency(stats.costPerClient)}
        label="Cost per Client"
        note={stats.costPerClientNote}
      />
      <KpiCard
        tone="secondary"
        icon={DollarSign}
        value={stats.payrollStatus}
        label="Payroll Status"
        note="Processing"
      />
    </div>
  );
}
