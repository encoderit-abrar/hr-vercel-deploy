import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import type { CriticalAlertItem } from "../data";

export interface CriticalStockAlertsPanelProps {
  items: CriticalAlertItem[];
  onReviewAlerts: () => void;
}

export default function CriticalStockAlertsPanel({ items, onReviewAlerts }: CriticalStockAlertsPanelProps) {
  return (
    <Card padding="p-4" className="gap-3.5">
      <div className="flex items-center justify-between">
        <h3 className="font-outfit text-[16px] font-bold text-primary-navy-dark">Critical Stock Alerts</h3>
        <span className="rounded-full bg-critical-bg px-2.5 py-1 font-outfit text-[11px] font-semibold text-critical">
          {items.length} Critical
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.id} className="rounded-[10px] border border-[#F2DDDD] bg-card p-3.5 dark:border-[#4a2323]">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-outfit text-[13px] font-semibold text-primary-navy-dark">
                {item.name}
              </span>
              <Tags variant="danger" size="sm">
                {item.type.toUpperCase()}
              </Tags>
            </div>
            <p className="mt-1 font-outfit text-[12px] text-muted-foreground">{item.description}</p>
          </div>
        ))}

        {items.length === 0 && (
          <p className="py-6 text-center font-outfit text-[12.5px] text-muted-foreground">
            No critical alerts right now.
          </p>
        )}
      </div>

      <Button type="button" variant="admin-outline" onClick={onReviewAlerts}>
        Review Alerts
      </Button>
    </Card>
  );
}
