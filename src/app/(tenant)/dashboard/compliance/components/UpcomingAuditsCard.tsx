import { ArrowRight, CalendarClock } from "lucide-react";

import Card from "@/components/shared/Card";
import type { UpcomingAudit } from "../data";

export interface UpcomingAuditsCardProps {
  audits: UpcomingAudit[];
  onViewAll: () => void;
}

export default function UpcomingAuditsCard({ audits, onViewAll }: UpcomingAuditsCardProps) {
  return (
    <Card padding="p-0" className="flex min-w-0 flex-1 flex-col gap-0">
      <div className="flex items-center gap-2.5 border-b border-border p-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
          <CalendarClock size={15} />
        </span>
        <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Upcoming Audits / Inspections</span>
      </div>

      <div className="flex flex-1 flex-col divide-y divide-border">
        {audits.map((audit) => (
          <div key={audit.id} className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{audit.title}</span>
            <span className="shrink-0 font-outfit text-[11.5px] text-muted-foreground">{audit.date}</span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onViewAll}
        className="flex items-center justify-center gap-1.5 border-t border-border py-2.5 font-outfit text-[12.5px] font-semibold text-secondary transition-colors hover:bg-muted"
      >
        View All Audits
        <ArrowRight size={13} />
      </button>
    </Card>
  );
}
