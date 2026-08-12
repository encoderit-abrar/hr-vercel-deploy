import { AlertTriangle, ArrowLeftRight, PackageCheck, XCircle } from "lucide-react";

import Card from "@/components/shared/Card";
import { cn } from "@/lib/utils";
import type { StockMovementEvent, StockMovementTone } from "../data";

const TONE_STYLES: Record<StockMovementTone, { iconBg: string; iconText: string; icon: typeof PackageCheck }> = {
  primary: { iconBg: "bg-secondary/10", iconText: "text-secondary", icon: PackageCheck },
  warning: { iconBg: "bg-warning-bg", iconText: "text-warning", icon: AlertTriangle },
  critical: { iconBg: "bg-critical-bg", iconText: "text-critical", icon: XCircle },
  secondary: { iconBg: "bg-[#F1EAFE] dark:bg-[#241c3b]", iconText: "text-[#7656D6] dark:text-[#9b85e0]", icon: ArrowLeftRight },
};

export interface RecentStockMovementPanelProps {
  events: StockMovementEvent[];
  onViewFullLog: () => void;
}

export default function RecentStockMovementPanel({ events, onViewFullLog }: RecentStockMovementPanelProps) {
  return (
    <Card padding="p-4" className="gap-3.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-outfit text-[16px] font-bold text-primary-navy-dark">Recent Stock Movement</h3>
        <button
          type="button"
          onClick={onViewFullLog}
          className="shrink-0 font-outfit text-[12px] font-semibold text-secondary hover:underline"
        >
          View full activity log
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {events.map((event) => {
          const styles = TONE_STYLES[event.tone];
          const Icon = styles.icon;
          return (
            <div key={event.id} className="flex items-start gap-2.5">
              <span
                className={cn("flex size-8 shrink-0 items-center justify-center rounded-[8px]", styles.iconBg, styles.iconText)}
              >
                <Icon size={14} />
              </span>
              <div className="flex min-w-0 flex-col gap-0.5">
                <p className="font-outfit text-[12.5px] text-foreground">
                  <span className="font-semibold text-primary-navy-dark">{event.itemName}</span> {event.description}
                </p>
                <span className="font-outfit text-[11.5px] text-muted-foreground">{event.timestamp}</span>
              </div>
            </div>
          );
        })}

        {events.length === 0 && (
          <p className="py-6 text-center font-outfit text-[12.5px] text-muted-foreground">
            No recent activity.
          </p>
        )}
      </div>
    </Card>
  );
}
