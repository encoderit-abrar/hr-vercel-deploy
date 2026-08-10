import { AlertTriangle } from "lucide-react";

import Card from "@/components/shared/Card";
import { CRITICAL_ALERTS } from "../data";

export default function CriticalAlertsBanner() {
  return (
    <Card
      padding="p-4"
      className="gap-3.5 border-[#F5DEDE] bg-[#FDF3F3] dark:border-[#4a2323] dark:bg-[#2a1616]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <AlertTriangle size={16} className="text-critical" />
          <span className="font-outfit text-[13px] font-bold tracking-wide text-critical uppercase">
            Critical Alerts ({CRITICAL_ALERTS.length})
          </span>
        </div>
        <button
          type="button"
          className="font-outfit text-[11.5px] font-bold tracking-wide text-critical uppercase transition-colors hover:text-critical/80"
        >
          View All Critical
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        {CRITICAL_ALERTS.map((alert) => (
          <div
            key={alert.id}
            className="flex min-w-[130px] flex-1 items-center gap-3 rounded-[10px] border border-dashed border-critical bg-card px-3.5 py-2.5"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-critical-bg">
              <AlertTriangle size={14} className="text-critical" />
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="font-outfit text-[11.5px] text-muted-foreground">
                {alert.label}
              </span>
              <span className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
                {alert.detail}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
