import { AlertTriangle, Clock, Lock, FileStack } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import { cn } from "@/lib/utils";
import type { DocumentStats } from "../data";

type Tone = "secondary" | "critical" | "warning" | "success";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string }> = {
  secondary: { iconBg: "bg-secondary/10", iconText: "text-secondary" },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical" },
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning" },
  success: { iconBg: "bg-success-bg", iconText: "text-success" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof FileStack }) {
  const styles = TONE_STYLES[tone];
  return (
    <span className={cn("flex size-9 items-center justify-center rounded-[11px]", styles.iconBg, styles.iconText)}>
      <Icon size={17} />
    </span>
  );
}

export default function DocumentStatCards({ stats }: { stats: DocumentStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        top={<StatIcon tone="secondary" icon={FileStack} />}
        value={stats.totalDocuments.toLocaleString()}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Total Documents</StatLabel>
            <span className="font-outfit text-[12px] font-semibold text-success">{stats.totalDocumentsTrend}</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="critical" icon={AlertTriangle} />}
        value={stats.missingRequired}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Missing Required Documents</StatLabel>
            <span className="font-outfit text-[12px] font-semibold text-critical">Review required</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="warning" icon={Clock} />}
        value={stats.expiringSoon}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Expiring Soon</StatLabel>
            <span className="font-outfit text-[12px] text-muted-foreground">Within 30 days</span>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="success" icon={Lock} />}
        value={stats.restrictedFiles}
        bottom={
          <div className="flex flex-col gap-1">
            <StatLabel uppercase>Restricted Files</StatLabel>
            <span className="font-outfit text-[12px] font-semibold text-success">Protected</span>
          </div>
        }
      />
    </div>
  );
}
