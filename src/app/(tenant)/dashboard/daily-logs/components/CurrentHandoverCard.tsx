import { AlertTriangle } from "lucide-react";

import Card from "@/components/shared/Card";
import { Button } from "@/components/ui/button";
import type { HandoverAlert } from "../data";

export interface CurrentHandoverCardProps {
  handover: HandoverAlert;
  onAcknowledge: () => void;
  onViewDetails: () => void;
}

export default function CurrentHandoverCard({
  handover,
  onAcknowledge,
  onViewDetails,
}: CurrentHandoverCardProps) {
  return (
    <Card padding="p-4" className="gap-3.5">
      <div className="flex items-center justify-between">
        <h3 className="font-outfit text-[16px] font-bold text-primary-navy-dark">
          Current Handover
        </h3>
        <span className="rounded-full bg-critical-bg px-2.5 py-1 font-outfit text-[11px] font-semibold text-critical">
          {handover.alertingCount} Alerting
        </span>
      </div>

      <div className="flex items-center gap-1.5 font-outfit text-[13px] font-semibold text-primary-navy-dark">
        <span>{handover.fromShift}</span>
        <span className="text-muted-foreground">→</span>
        <span>{handover.toShift}</span>
      </div>

      <div className="flex items-start gap-2.5 rounded-[11px] border border-critical/20 bg-critical-bg p-3.5">
        <AlertTriangle size={16} className="mt-0.5 shrink-0 text-critical" />
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[13px] font-semibold text-foreground">
            {handover.title}
          </span>
          <span className="font-outfit text-[12.5px] text-muted-foreground">
            {handover.description}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-0.5">
        <span className="font-outfit text-[12.5px] font-semibold text-muted-foreground">
          From: <span className="text-foreground">{handover.fromStaff}</span> → To:{" "}
          <span className="text-foreground">{handover.toStaff}</span>
        </span>
        <span className="font-outfit text-[12px] text-muted-foreground">
          {handover.updatedLabel}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button type="button" variant="admin" size="sm" className="flex-1" onClick={onAcknowledge}>
          Acknowledge
        </Button>
        <Button
          type="button"
          variant="admin-outline"
          size="sm"
          className="flex-1"
          onClick={onViewDetails}
        >
          View Details
        </Button>
      </div>
    </Card>
  );
}
