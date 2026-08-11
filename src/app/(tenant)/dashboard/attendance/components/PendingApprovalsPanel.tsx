import { ArrowRight } from "lucide-react";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import type { AttendanceRecord } from "../data";
import { formatTime12h, type ManualEntryFormValues } from "../manualEntryFormSchema";

export interface PendingApprovalItem {
  record: AttendanceRecord;
  details: ManualEntryFormValues;
}

export interface PendingApprovalsPanelProps {
  items: PendingApprovalItem[];
  onApprove: (item: PendingApprovalItem) => void;
  onReject: (item: PendingApprovalItem) => void;
  onReview: (item: PendingApprovalItem) => void;
}

export default function PendingApprovalsPanel({
  items,
  onApprove,
  onReject,
  onReview,
}: PendingApprovalsPanelProps) {
  return (
    <Card padding="p-4" className="gap-3.5">
      <div className="flex items-center justify-between">
        <h3 className="font-outfit text-[16px] font-bold text-primary-navy-dark">
          Pending Approvals
        </h3>
        <span className="rounded-full bg-warning-bg px-2.5 py-1 font-outfit text-[11px] font-semibold text-warning">
          {items.length} Pending
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {items.map(({ record, details }) => (
          <div key={record.id} className="rounded-[10px] border border-border p-3.5">
            <div className="flex items-center gap-2.5">
              <span
                className="flex size-8 shrink-0 items-center justify-center rounded-full font-outfit text-[11px] font-semibold text-white"
                style={{ backgroundColor: record.avatarColor }}
              >
                {record.initials}
              </span>
              <div className="flex min-w-0 flex-col">
                <span className="truncate font-outfit text-[13px] font-semibold text-primary-navy-dark">
                  {record.staffName}
                </span>
                <span className="truncate font-outfit text-[11.5px] text-muted-foreground">
                  {record.residence}
                </span>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 font-outfit text-[12px] font-medium text-muted-foreground">
              <span>
                {formatTime12h(details.originalClockIn)} – {formatTime12h(details.originalClockOut)}
              </span>
              <ArrowRight size={12} className="shrink-0" />
              <span className="font-semibold text-secondary">
                {formatTime12h(details.requestedClockIn)} – {formatTime12h(details.requestedClockOut)}
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between gap-2">
              <Tags variant="warning" size="sm" shape="rounded">
                {details.reasonCategory.toUpperCase()}
              </Tags>
              <span className="font-outfit text-[11px] text-muted-foreground">
                Submitted by {details.submittedBy}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <Button
                type="button"
                variant="admin"
                size="sm"
                className="flex-1"
                onClick={() => onApprove({ record, details })}
              >
                Approve
              </Button>
              <Button
                type="button"
                variant="admin-outline"
                size="sm"
                className="flex-1"
                onClick={() => onReject({ record, details })}
              >
                Reject
              </Button>
            </div>
            <button
              type="button"
              onClick={() => onReview({ record, details })}
              className="mt-2 w-full text-center font-outfit text-[12px] font-semibold text-secondary hover:underline"
            >
              Review details
            </button>
          </div>
        ))}

        {items.length === 0 && (
          <p className="py-6 text-center font-outfit text-[12.5px] text-muted-foreground">
            No corrections awaiting review.
          </p>
        )}
      </div>
    </Card>
  );
}
