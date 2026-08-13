import type { LucideIcon } from "lucide-react";

import Card from "@/components/shared/Card";
import { cn } from "@/lib/utils";
import type { ComplianceUrgency, MiniComplianceRow } from "../data";

const URGENCY_STYLES: Record<ComplianceUrgency, string> = {
  critical: "bg-critical-bg text-critical",
  warning: "bg-warning-bg text-warning",
  info: "bg-secondary/10 text-secondary",
  success: "bg-success-bg text-success",
};

export interface MiniComplianceCardProps {
  icon: LucideIcon;
  title: string;
  rows: MiniComplianceRow[];
  linkLabel: string;
  onViewMore: () => void;
}

export default function MiniComplianceCard({ icon: Icon, title, rows, linkLabel, onViewMore }: MiniComplianceCardProps) {
  return (
    <Card padding="p-0" className="min-w-0 flex-1 gap-0">
      <div className="flex items-center gap-2.5 border-b border-border p-3.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
          <Icon size={15} />
        </span>
        <span className="font-outfit text-[13px] font-bold text-primary-navy-dark">{title}</span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-2">
            <span className="min-w-0 truncate font-outfit text-[12px] text-muted-foreground">{row.label}</span>
            <span
              className={cn(
                "flex size-[22px] shrink-0 items-center justify-center rounded-[6px] font-outfit text-[11px] font-bold",
                URGENCY_STYLES[row.urgency],
              )}
            >
              {row.count}
            </span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onViewMore}
        className="border-t border-border py-2.5 text-center font-outfit text-[12px] font-semibold text-secondary transition-colors hover:bg-muted"
      >
        {linkLabel}
      </button>
    </Card>
  );
}
