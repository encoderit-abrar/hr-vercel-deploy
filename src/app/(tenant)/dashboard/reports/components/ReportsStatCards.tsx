import { AlertTriangle, CalendarClock, Download, FileBarChart2 } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import type { ReportsStats } from "../data";

type Tone = "secondary" | "purple" | "success" | "critical";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string }> = {
  secondary: { iconBg: "bg-secondary/10", iconText: "text-secondary" },
  purple: { iconBg: "bg-[#F1EAFE] dark:bg-[#241c3b]", iconText: "text-[#7656D6] dark:text-[#9b85e0]" },
  success: { iconBg: "bg-success-bg", iconText: "text-success" },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof FileBarChart2 }) {
  const styles = TONE_STYLES[tone];
  return (
    <span className={cn("flex size-9 items-center justify-center rounded-[11px]", styles.iconBg, styles.iconText)}>
      <Icon size={17} />
    </span>
  );
}

export default function ReportsStatCards({ stats }: { stats: ReportsStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        top={<StatIcon tone="secondary" icon={FileBarChart2} />}
        value={stats.reportsAvailable}
        bottom={<StatLabel uppercase>Reports Available</StatLabel>}
      />
      <StatCard
        top={<StatIcon tone="purple" icon={CalendarClock} />}
        value={stats.scheduledReports}
        bottom={<StatLabel uppercase>Scheduled Reports</StatLabel>}
      />
      <StatCard
        top={<StatIcon tone="success" icon={Download} />}
        value={stats.exportsThisMonth}
        bottom={<StatLabel uppercase>Exports This Month</StatLabel>}
      />
      <StatCard
        top={<StatIcon tone="critical" icon={AlertTriangle} />}
        value={stats.criticalTrends}
        bottom={
          <div className="flex items-center justify-between gap-2">
            <StatLabel uppercase>Critical Trends</StatLabel>
            <Tags variant="danger" size="sm">Review</Tags>
          </div>
        }
      />
    </div>
  );
}
