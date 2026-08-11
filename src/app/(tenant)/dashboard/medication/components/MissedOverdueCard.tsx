import { AlertTriangle } from "lucide-react";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import type { AlertItem, AlertStatus } from "../data";

const STATUS_VARIANT: Record<AlertStatus, "danger" | "warning"> = {
  Missed: "danger",
  "Needs Review": "warning",
  Overdue: "danger",
};

export interface MissedOverdueCardProps {
  items: AlertItem[];
  onReviewAll?: () => void;
}

export default function MissedOverdueCard({ items, onReviewAll }: MissedOverdueCardProps) {
  return (
    <Card padding="p-4" className="gap-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <AlertTriangle size={15} className="text-critical" />
          <h3 className="font-outfit text-[15px] font-bold text-primary-navy-dark">
            Missed / Overdue
          </h3>
        </div>
        <Tags variant="danger" size="sm" shape="pill">
          {items.length} alerts
        </Tags>
      </div>

      <div className="flex flex-col gap-2.5">
        {items.map((item) => (
          <div key={item.id} className="rounded-[11px] border border-border bg-critical-bg/40 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-outfit text-[13px] font-semibold text-primary-navy-dark">
                {item.residentName}
              </span>
              <Tags variant={STATUS_VARIANT[item.status]} size="sm" shape="pill">
                {item.status}
              </Tags>
            </div>
            <span className="mt-1.5 block font-outfit text-[12px] text-muted-foreground">
              {item.note}
            </span>
          </div>
        ))}

        {items.length === 0 && (
          <p className="py-6 text-center font-outfit text-[12.5px] text-muted-foreground">
            No missed or overdue medications.
          </p>
        )}
      </div>

      <Button type="button" variant="admin-outline" className="w-full" onClick={onReviewAll}>
        Review All
      </Button>
    </Card>
  );
}
