import { ClipboardList } from "lucide-react";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import type { CorrectiveAction, CorrectiveActionStatus } from "../data";

const STATUS_VARIANT: Record<CorrectiveActionStatus, "neutral" | "info" | "success"> = {
  Open: "neutral",
  "In Progress": "info",
  Completed: "success",
};

export interface CorrectiveActionsPanelProps {
  actions: CorrectiveAction[];
  totalCount: number;
  onViewAll: () => void;
}

export default function CorrectiveActionsPanel({ actions, totalCount, onViewAll }: CorrectiveActionsPanelProps) {
  return (
    <Card padding="p-0" className="flex h-full min-w-0 flex-col gap-0">
      <div className="flex items-center justify-between gap-2 border-b border-border p-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
            <ClipboardList size={15} />
          </span>
          <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Corrective Actions</span>
        </div>
        <button
          type="button"
          onClick={onViewAll}
          className="shrink-0 font-outfit text-[12px] font-semibold text-secondary hover:underline"
        >
          View All
        </button>
      </div>

      <div className="flex flex-1 flex-col divide-y divide-border overflow-y-auto">
        {actions.map((action) => (
          <div key={action.id} className="flex flex-col gap-2 p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{action.action}</span>
                <span className="font-outfit text-[11px] text-muted-foreground">{action.relatedIssue}</span>
              </div>
              <Tags variant={STATUS_VARIANT[action.status]} size="sm" className="shrink-0">
                {action.status}
              </Tags>
            </div>
            <div className="flex items-center justify-between gap-2 font-outfit text-[11px] text-muted-foreground">
              <span>{action.owner}</span>
              <span>{action.dueDate}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-secondary" style={{ width: `${action.progressPercent}%` }} />
              </div>
              <span className="shrink-0 font-outfit text-[11px] font-semibold text-primary-navy-dark">
                {action.progressPercent}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border px-4 py-3">
        <span className="font-outfit text-[11.5px] text-muted-foreground">
          Showing 1 to {actions.length} of {totalCount} actions
        </span>
      </div>
    </Card>
  );
}
