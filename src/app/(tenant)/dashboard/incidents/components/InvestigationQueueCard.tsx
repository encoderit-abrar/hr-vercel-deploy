import { ArrowRight, ClipboardCheck } from "lucide-react";

import Card from "@/components/shared/Card";
import { cn } from "@/lib/utils";
import type { InvestigationQueueItem } from "../data";

export interface InvestigationQueueCardProps {
  items: InvestigationQueueItem[];
  pendingReview: number;
  openInvestigations: number;
  onViewQueue: () => void;
}

export default function InvestigationQueueCard({
  items,
  pendingReview,
  openInvestigations,
  onViewQueue,
}: InvestigationQueueCardProps) {
  return (
    <Card padding="p-5" className="gap-4">
      <div className="flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
          <ClipboardCheck size={15} />
        </span>
        <h3 className="font-outfit text-[14px] font-bold text-primary-navy-dark">Investigation Queue</h3>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="flex flex-col gap-0.5 rounded-[8px] border border-warning/30 bg-warning-bg p-3">
          <span className="font-outfit text-[18px] font-extrabold text-warning">{pendingReview}</span>
          <span className="font-outfit text-[11.5px] font-medium text-warning/85">Pending Review</span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-[8px] border border-border bg-muted/40 p-3">
          <span className="font-outfit text-[18px] font-extrabold text-primary-navy-dark">{openInvestigations}</span>
          <span className="font-outfit text-[11.5px] font-medium text-muted-foreground">Open Investigations</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-3 border-b border-[#EEF1F4] py-2 last:border-b-0 dark:border-border">
            <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{item.caseName}</span>
            <span className="font-outfit text-[11.5px] text-muted-foreground">{item.stage}</span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onViewQueue}
        className={cn(
          "flex items-center justify-center gap-1.5 rounded-[8px] border border-border bg-card px-3.5 py-2.5 font-outfit text-[13px] font-semibold text-secondary transition-colors hover:bg-muted",
        )}
      >
        View Queue
        <ArrowRight size={14} />
      </button>
    </Card>
  );
}
