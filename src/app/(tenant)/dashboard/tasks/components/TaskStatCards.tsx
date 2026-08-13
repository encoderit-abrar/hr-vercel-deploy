import { AlertTriangle, CheckCircle2, ListChecks, Repeat } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import type { TaskStats } from "../data";

type Tone = "success" | "warning" | "critical" | "info";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string }> = {
  success: { iconBg: "bg-success-bg", iconText: "text-success" },
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning" },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical" },
  info: { iconBg: "bg-secondary/10", iconText: "text-secondary" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof ListChecks }) {
  const styles = TONE_STYLES[tone];
  return (
    <span className={cn("flex size-9 items-center justify-center rounded-[11px]", styles.iconBg, styles.iconText)}>
      <Icon size={17} />
    </span>
  );
}

export default function TaskStatCards({ stats }: { stats: TaskStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        top={<StatIcon tone="success" icon={CheckCircle2} />}
        value={`${stats.completionPercent}%`}
        bottom={
          <div className="flex items-center justify-between gap-2">
            <StatLabel uppercase>Today&apos;s Completion %</StatLabel>
            <Tags variant="success" size="sm">Good</Tags>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="warning" icon={ListChecks} />}
        value={stats.pendingTasks}
        bottom={
          <div className="flex items-center justify-between gap-2">
            <StatLabel uppercase>Pending Tasks</StatLabel>
            <Tags variant="warning" size="sm">Review</Tags>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="critical" icon={AlertTriangle} />}
        value={stats.overdueTasks}
        bottom={
          <div className="flex items-center justify-between gap-2">
            <StatLabel uppercase>Overdue Tasks</StatLabel>
            <Tags variant="danger" size="sm">Overdue</Tags>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="info" icon={Repeat} />}
        value={stats.recurringTasksActive}
        bottom={<StatLabel uppercase>Recurring Tasks Active</StatLabel>}
      />
    </div>
  );
}
