import { AlertOctagon, ClipboardCheck, FileWarning, PlayCircle, ShieldCheck, Timer } from "lucide-react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import type { ComplianceStats } from "../data";

type Tone = "success" | "warning" | "critical" | "info";

const TONE_STYLES: Record<Tone, { iconBg: string; iconText: string }> = {
  success: { iconBg: "bg-success-bg", iconText: "text-success" },
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning" },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical" },
  info: { iconBg: "bg-secondary/10", iconText: "text-secondary" },
};

function StatIcon({ tone, icon: Icon }: { tone: Tone; icon: typeof ShieldCheck }) {
  const styles = TONE_STYLES[tone];
  return (
    <span className={cn("flex size-9 items-center justify-center rounded-[11px]", styles.iconBg, styles.iconText)}>
      <Icon size={17} />
    </span>
  );
}

export default function ComplianceStatCards({ stats }: { stats: ComplianceStats }) {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <StatCard
        top={<StatIcon tone="success" icon={ShieldCheck} />}
        value={`${stats.auditReadinessScore}%`}
        bottom={
          <div className="flex items-center justify-between gap-2">
            <StatLabel uppercase>Audit Readiness</StatLabel>
            <Tags variant="success" size="sm">Good</Tags>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="warning" icon={FileWarning} />}
        value={stats.missingDocuments}
        bottom={
          <div className="flex items-center justify-between gap-2">
            <StatLabel uppercase>Missing Documents</StatLabel>
            <Tags variant="warning" size="sm">Review</Tags>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="warning" icon={Timer} />}
        value={stats.expiringStaffCerts}
        bottom={
          <div className="flex items-center justify-between gap-2">
            <StatLabel uppercase>Expiring Staff Certs</StatLabel>
            <Tags variant="warning" size="sm">Due Soon</Tags>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="critical" icon={AlertOctagon} />}
        value={stats.medicationErrors}
        bottom={
          <div className="flex items-center justify-between gap-2">
            <StatLabel uppercase>Medication Errors</StatLabel>
            <Tags variant="danger" size="sm">High</Tags>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="info" icon={PlayCircle} />}
        value={stats.openCorrectiveActions}
        bottom={
          <div className="flex items-center justify-between gap-2">
            <StatLabel uppercase>Open Corrective Actions</StatLabel>
            <Tags variant="info" size="sm">In Progress</Tags>
          </div>
        }
      />
      <StatCard
        top={<StatIcon tone="critical" icon={ClipboardCheck} />}
        value={stats.overdueReviews}
        bottom={
          <div className="flex items-center justify-between gap-2">
            <StatLabel uppercase>Overdue Reviews</StatLabel>
            <Tags variant="danger" size="sm">Overdue</Tags>
          </div>
        }
      />
    </div>
  );
}
