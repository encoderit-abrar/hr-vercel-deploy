import Card from "@/components/shared/Card";
import { Button } from "@/components/ui/button";
import type { SwapRequest } from "../data";

export interface SwapRequestsPanelProps {
  requests: SwapRequest[];
  onApprove: (request: SwapRequest) => void;
  onDeny: (request: SwapRequest) => void;
}

export default function SwapRequestsPanel({
  requests,
  onApprove,
  onDeny,
}: SwapRequestsPanelProps) {
  return (
    <Card padding="p-4" className="gap-3.5">
      <h3 className="font-outfit text-[16px] font-bold text-primary-navy-dark">
        Swap Requests
      </h3>

      <div className="flex flex-col gap-3.5 rounded-[10px] border border-border p-3.5">
        {requests.map((request) => (
          <div key={request.id} className="flex items-start gap-2.5">
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-full font-outfit text-[12px] font-semibold text-white"
              style={{ backgroundColor: request.avatarColor }}
            >
              {request.initials}
            </span>
            <div className="flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-0.5">
                <span className="font-outfit text-[13.5px] font-semibold text-foreground">
                  <span className="font-bold">{request.staffName}</span> wants to swap:
                </span>
                <span className="font-outfit text-[12.5px] text-muted-foreground">
                  {request.fromLabel} → {request.toLabel}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="admin"
                  size="sm"
                  className="flex-1"
                  onClick={() => onApprove(request)}
                >
                  Approve
                </Button>
                <Button
                  type="button"
                  variant="admin-outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => onDeny(request)}
                >
                  Deny
                </Button>
              </div>
            </div>
          </div>
        ))}

        {requests.length === 0 && (
          <p className="py-2 text-center font-outfit text-[12.5px] text-muted-foreground">
            No pending swap requests.
          </p>
        )}
      </div>
    </Card>
  );
}
