import { AlertTriangle, ClipboardList, FileWarning, ShieldAlert } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import { cn } from "@/lib/utils";
import type { IncidentStats } from "../data";

type Tone = "info" | "critical" | "warning" | "neutral";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string }> = {
  info: { iconBg: "bg-secondary/10", iconText: "text-secondary" },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical" },
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning" },
  neutral: { iconBg: "bg-muted", iconText: "text-muted-foreground" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof ShieldAlert }) {
  const styles = TONE_STYLES[tone];
  return (
    <span className={cn("flex size-9 items-center justify-center rounded-[11px]", styles.iconBg, styles.iconText)}>
      <Icon size={17} />
    </span>
  );
}

export default function IncidentStatCards({ stats }: { stats: IncidentStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        top={<StatIcon tone="info" icon={ClipboardList} />}
        value={stats.totalIncidents}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Total Incidents</StatLabel>
            <span className="font-outfit text-[12px] font-semibold text-secondary">{stats.totalIncidentsTrend}</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="critical" icon={ShieldAlert} />}
        value={stats.criticalIncidents}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Critical Incidents</StatLabel>
            <span className="font-outfit text-[12px] font-semibold text-critical">Needs immediate attention</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="warning" icon={AlertTriangle} />}
        value={stats.pendingSupervisorReview}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Pending Supervisor Review</StatLabel>
            <span className="font-outfit text-[12px] font-semibold text-warning">Awaiting sign-off</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="neutral" icon={FileWarning} />}
        value={stats.draftReports}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Draft Reports</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">Not yet submitted</span>
          </div>
        }
      />
    </div>
  );
}
