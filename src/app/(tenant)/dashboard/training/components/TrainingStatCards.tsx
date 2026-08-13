import { Award, CheckCircle2, ClipboardList, Clock, TriangleAlert } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import { cn } from "@/lib/utils";
import type { TrainingStats } from "../data";

type Tone = "info" | "success" | "warning" | "critical" | "purple";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string }> = {
  info: { iconBg: "bg-secondary/10", iconText: "text-secondary" },
  success: { iconBg: "bg-success-bg", iconText: "text-success" },
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning" },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical" },
  purple: { iconBg: "bg-[#F1EAFE] dark:bg-[#241c3b]", iconText: "text-[#7656D6] dark:text-[#9b85e0]" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof ClipboardList }) {
  const styles = TONE_STYLES[tone];
  return (
    <span className={cn("flex size-9 items-center justify-center rounded-[11px]", styles.iconBg, styles.iconText)}>
      <Icon size={17} />
    </span>
  );
}

export default function TrainingStatCards({ stats }: { stats: TrainingStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-5">
      <StatCard
        top={<StatIcon tone="info" icon={ClipboardList} />}
        value={stats.assigned}
        bottom={<StatLabel uppercase>Assigned</StatLabel>}
      />
      <StatCard
        top={<StatIcon tone="success" icon={CheckCircle2} />}
        value={stats.completed}
        bottom={<StatLabel uppercase>Completed</StatLabel>}
      />
      <StatCard
        top={<StatIcon tone="warning" icon={Clock} />}
        value={stats.inProgress}
        bottom={<StatLabel uppercase>In Progress</StatLabel>}
      />
      <StatCard
        top={<StatIcon tone="critical" icon={TriangleAlert} />}
        value={stats.overdue}
        bottom={<StatLabel uppercase>Overdue</StatLabel>}
      />
      <StatCard
        top={<StatIcon tone="purple" icon={Award} />}
        value={stats.certificatesIssued}
        bottom={<StatLabel uppercase>Certificates Issued</StatLabel>}
      />
    </div>
  );
}
