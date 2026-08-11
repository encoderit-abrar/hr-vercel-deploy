import { AlertTriangle, FileClock, FileText, Handshake } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import { cn } from "@/lib/utils";
import type { DailyLogStats } from "../data";

type Tone = "secondary" | "warning" | "critical" | "info";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string }> = {
  secondary: { iconBg: "bg-secondary/10", iconText: "text-secondary" },
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning" },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical" },
  info: { iconBg: "bg-info-bg", iconText: "text-info" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof FileText }) {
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

export default function DailyLogStatCards({ stats }: { stats: DailyLogStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        top={<StatIcon tone="secondary" icon={FileText} />}
        value={stats.logsToday}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Logs Today</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">
              Submitted across all residences
            </span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="warning" icon={Handshake} />}
        value={stats.activeHandovers}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Active Handovers</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">
              Awaiting acknowledgement
            </span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="critical" icon={AlertTriangle} />}
        value={stats.flaggedNotes}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Flagged Notes</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">
              Require admin review
            </span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="info" icon={FileClock} />}
        value={stats.draftLogs}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Draft Logs</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">
              Pending completion
            </span>
          </div>
        }
      />
    </div>
  );
}
