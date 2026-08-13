import { Activity, ClipboardCheck, Users, UserCheck } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import { cn } from "@/lib/utils";
import type { DailyActivityStats } from "../data";

type Tone = "secondary" | "success" | "info" | "warning";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string }> = {
  secondary: { iconBg: "bg-secondary/10", iconText: "text-secondary" },
  success: { iconBg: "bg-success-bg", iconText: "text-success" },
  info: { iconBg: "bg-[#EEF3F8] dark:bg-[#1a2332]", iconText: "text-[#61758D] dark:text-[#8e9eaf]" },
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof Activity }) {
  const styles = TONE_STYLES[tone];
  return (
    <span className={cn("flex size-9 items-center justify-center rounded-[11px]", styles.iconBg, styles.iconText)}>
      <Icon size={17} />
    </span>
  );
}

export default function DailyActivityStatCards({ stats }: { stats: DailyActivityStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        top={<StatIcon tone="secondary" icon={Activity} />}
        value={stats.todaysActivities}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Today&apos;s Activities</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">Activities recorded today</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="success" icon={Users} />}
        value={stats.activeClients}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Active Clients</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">Clients with activity updates</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="info" icon={UserCheck} />}
        value={stats.staffEntries}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Staff Entries</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">Staff submitted updates</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="warning" icon={ClipboardCheck} />}
        value={stats.pendingReview}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Pending Review</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">Activities requiring attention</span>
          </div>
        }
      />
    </div>
  );
}
