"use client";

import { Download, Eye, FileText, Pencil } from "lucide-react";

import Card from "@/components/shared/Card";
import { ModalBody } from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { ActivityEntry, ActivityStatus, ActivityType } from "../../data";

const TYPE_VARIANT: Record<ActivityType, "info" | "cyan" | "warning" | "success" | "purple"> = {
  "Personal Activity": "info",
  "Health Observation": "cyan",
  "Medication Related": "warning",
  "Care Activity": "success",
  "Behaviour Update": "purple",
};

const STATUS_VARIANT: Record<ActivityStatus, "success" | "info" | "warning"> = {
  Completed: "success",
  Reviewed: "info",
  "Pending Review": "warning",
};

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">{label}</span>
      <span className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">{value || "—"}</span>
    </div>
  );
}

export interface ActivityDetailModalProps {
  activity: ActivityEntry | null;
  onOpenChange: (open: boolean) => void;
  onEdit: (activity: ActivityEntry) => void;
}

export default function ActivityDetailModal({ activity, onOpenChange, onEdit }: ActivityDetailModalProps) {
  const open = activity !== null;

  if (!activity) return null;

  const [datePart, timePart] = activity.dateTime.split(" · ");

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="md" tall>
      <div className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          title="Activity Details"
          description={`${activity.activityId} · Recorded ${activity.dateTime}`}
          badge={<Tags variant={STATUS_VARIANT[activity.status]}>{activity.status}</Tags>}
        />

        <ModalBody>
          <div className="flex flex-col gap-4">
            <Card padding="p-4" className="flex-row items-center gap-3.5">
              <span
                className="flex size-12 shrink-0 items-center justify-center rounded-[14px] font-outfit text-[16px] font-bold text-white"
                style={{ background: "linear-gradient(135deg, #2E7D6E 0%, #1E3A5F 100%)" }}
              >
                {initialsOf(activity.clientName)}
              </span>
              <div className="flex min-w-0 flex-col gap-1.5">
                <span className="font-outfit text-[15px] font-bold text-primary-navy-dark">{activity.clientName}</span>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-outfit text-[12px] text-muted-foreground">🏠 {activity.clientResidence}</span>
                  <span className="font-outfit text-[12px] text-muted-foreground">
                    Care Level: <span className="font-semibold text-foreground">{activity.clientCareLevel}</span>
                  </span>
                </div>
              </div>
            </Card>

            <Card padding="p-4" className="gap-4">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Activity Information</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">Activity Type</span>
                  <Tags variant={TYPE_VARIANT[activity.type]} className="w-fit">
                    {activity.type}
                  </Tags>
                </div>
                <DetailField label="Recorded By" value={`${activity.recordedByName} · ${activity.recordedByRole}`} />
                <div className="flex flex-col gap-1 sm:col-span-2">
                  <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">Description</span>
                  <span className="font-outfit text-[13px] text-foreground">{activity.description}</span>
                </div>
                <DetailField label="Date" value={datePart} />
                <DetailField label="Time" value={timePart} />
              </div>
            </Card>

            {activity.notes && (
              <Card padding="p-4" className="gap-2">
                <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Additional Notes</h3>
                <p className="font-outfit text-[13px] text-muted-foreground">{activity.notes}</p>
              </Card>
            )}

            {activity.attachments.length > 0 && (
              <Card padding="p-4" className="gap-3">
                <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Attachments</h3>
                {activity.attachments.map((file) => (
                  <div key={file.name} className="flex items-center gap-2.5 rounded-[11px] border border-border p-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-muted text-muted-foreground">
                      <FileText size={14} />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{file.name}</span>
                      <span className="font-outfit text-[11px] text-muted-foreground">{file.size}</span>
                    </div>
                    <button type="button" className="flex items-center gap-1 font-outfit text-[12px] font-semibold text-secondary hover:underline">
                      <Eye size={13} />
                      View
                    </button>
                    <button type="button" className="flex items-center gap-1 font-outfit text-[12px] font-semibold text-muted-foreground hover:underline">
                      <Download size={13} />
                      Download
                    </button>
                  </div>
                ))}
              </Card>
            )}

            {activity.timeline.length > 0 && (
              <Card padding="p-4" className="gap-3">
                <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Activity Timeline</h3>
                <div className="flex flex-col">
                  {activity.timeline.map((entry, index) => (
                    <div key={`${entry.timestamp}-${index}`} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <span className="mt-1 size-2.5 shrink-0 rounded-full border-2 border-white bg-secondary ring-1 ring-secondary" />
                        {index < activity.timeline.length - 1 && <span className="w-px flex-1 bg-border" />}
                      </div>
                      <div className="flex flex-col gap-0.5 pb-4">
                        <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{entry.timestamp}</span>
                        <span className="font-outfit text-[12px] text-muted-foreground">{entry.description}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </ModalBody>

        <ModalFooter
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>Close</DialogClose>
              <Button type="button" variant="admin" onClick={() => onEdit(activity)}>
                <Pencil size={15} />
                Edit Activity
              </Button>
            </>
          }
        />
      </div>
    </Modal>
  );
}
