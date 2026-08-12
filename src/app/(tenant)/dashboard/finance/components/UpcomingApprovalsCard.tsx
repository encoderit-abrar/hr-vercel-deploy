import { ChevronRight, ClipboardList } from "lucide-react";

import Card from "@/components/shared/Card";
import { cn } from "@/lib/utils";
import type { ApprovalException, ApprovalExceptionTone } from "../data";

const TONE_STYLES: Record<ApprovalExceptionTone, { bg: string; text: string }> = {
  warning: { bg: "bg-warning-bg", text: "text-warning" },
  critical: { bg: "bg-critical-bg", text: "text-critical" },
  secondary: { bg: "bg-secondary/10", text: "text-secondary" },
};

export interface UpcomingApprovalsCardProps {
  items: ApprovalException[];
  onSelectItem: (item: ApprovalException) => void;
  onViewAll: () => void;
}

export default function UpcomingApprovalsCard({ items, onSelectItem, onViewAll }: UpcomingApprovalsCardProps) {
  return (
    <Card padding="p-0" className="gap-0">
      <div className="flex items-center gap-2.5 border-b border-border p-4">
        <ClipboardList size={16} className="text-primary-navy-dark" />
        <h3 className="font-outfit text-[14px] font-bold text-primary-navy-dark">
          Upcoming Approvals &amp; Exceptions
        </h3>
      </div>

      <div className="flex flex-col gap-2 p-4">
        {items.map((item) => {
          const styles = TONE_STYLES[item.tone];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectItem(item)}
              className="flex items-center gap-3 rounded-[10px] p-2.5 text-left transition-colors hover:bg-muted"
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full font-outfit text-[13px] font-bold",
                  styles.bg,
                  styles.text,
                )}
              >
                {item.count}
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate font-outfit text-[13px] font-semibold text-primary-navy-dark">
                  {item.title}
                </span>
                <span className="truncate font-outfit text-[11.5px] text-muted-foreground">
                  {item.description}
                </span>
              </div>
              <ChevronRight size={15} className="shrink-0 text-muted-foreground" />
            </button>
          );
        })}
      </div>

      <div className="border-t border-border p-3">
        <button
          type="button"
          onClick={onViewAll}
          className="w-full text-center font-outfit text-[12.5px] font-semibold text-secondary hover:underline"
        >
          View all approvals
        </button>
      </div>
    </Card>
  );
}
