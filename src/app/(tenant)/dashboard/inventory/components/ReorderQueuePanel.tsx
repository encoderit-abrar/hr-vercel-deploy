import { ArrowRight } from "lucide-react";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ReorderQueueItem } from "../data";

export interface ReorderQueuePanelProps {
  items: ReorderQueueItem[];
  onCreatePurchaseOrder: () => void;
}

export default function ReorderQueuePanel({ items, onCreatePurchaseOrder }: ReorderQueuePanelProps) {
  return (
    <Card padding="p-4" className="gap-3.5">
      <div className="flex items-center justify-between">
        <h3 className="font-outfit text-[16px] font-bold text-primary-navy-dark">Reorder Queue</h3>
        <span className="rounded-full bg-secondary/10 px-2.5 py-1 font-outfit text-[11px] font-semibold text-secondary">
          {items.length} pending
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item) => {
          const percent = Math.min(100, Math.round((item.currentQuantity / item.thresholdQuantity) * 100));
          return (
            <div key={item.id} className="rounded-[10px] border border-border p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-outfit text-[13px] font-semibold text-primary-navy-dark">
                  {item.name}
                </span>
                <Tags variant={item.urgency === "Critical" ? "danger" : "warning"} size="sm">
                  {item.urgency.toUpperCase()}
                </Tags>
              </div>
              <span className="font-outfit text-[11.5px] text-muted-foreground">{item.residence}</span>

              <div className="mt-2.5 flex items-center gap-2.5">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn("h-full rounded-full", item.urgency === "Critical" ? "bg-critical" : "bg-warning")}
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <span className="shrink-0 font-outfit text-[11.5px] font-semibold text-muted-foreground">
                  {item.currentQuantity} / {item.thresholdQuantity}
                </span>
              </div>
            </div>
          );
        })}

        {items.length === 0 && (
          <p className="py-6 text-center font-outfit text-[12.5px] text-muted-foreground">
            No reorders pending.
          </p>
        )}
      </div>

      <Button type="button" variant="admin" onClick={onCreatePurchaseOrder}>
        Create Purchase Order
        <ArrowRight size={15} />
      </Button>
    </Card>
  );
}
