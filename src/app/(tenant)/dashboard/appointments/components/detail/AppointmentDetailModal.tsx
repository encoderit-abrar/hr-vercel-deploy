"use client";

import { CalendarClock, Check, Pencil, X } from "lucide-react";

import Card from "@/components/shared/Card";
import { ModalBody } from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { FamilyRequestEntry, RequestStatus } from "../../data";
import { APPOINTMENT_CLIENT_OPTIONS, CLIENT_LOG_CONTEXT } from "../../data";
import RecentDailyLogContext from "../form/RecentDailyLogContext";

const STATUS_VARIANT: Record<RequestStatus, "warning" | "cyan" | "success" | "danger" | "info" | "neutral"> = {
  Pending: "warning",
  "Reschedule Requested": "cyan",
  Approved: "success",
  Rejected: "danger",
  Completed: "info",
  Cancelled: "neutral",
};

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">{label}</span>
      <span className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">{value || "—"}</span>
    </div>
  );
}

export interface AppointmentDetailModalProps {
  request: FamilyRequestEntry | null;
  onOpenChange: (open: boolean) => void;
  onApprove: (request: FamilyRequestEntry) => void;
  onReject: (request: FamilyRequestEntry) => void;
  onEdit: (request: FamilyRequestEntry) => void;
}

export default function AppointmentDetailModal({
  request,
  onOpenChange,
  onApprove,
  onReject,
  onEdit,
}: AppointmentDetailModalProps) {
  const open = request !== null;

  if (!request) return null;

  const isActionable = request.status === "Pending" || request.status === "Reschedule Requested";
  const client = APPOINTMENT_CLIENT_OPTIONS.find((option) => option.name === request.client);
  const logEntries = client ? (CLIENT_LOG_CONTEXT[client.id] ?? []) : [];

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="lg" tall>
      <div className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<CalendarClock />}
          iconClassName="bg-secondary text-white"
          title={request.purpose || request.requestType}
          description={`${request.requestId} · ${request.client}`}
          badge={<Tags variant={STATUS_VARIANT[request.status]}>{request.status}</Tags>}
        />

        <ModalBody>
          <div className="flex flex-col gap-4">
            <Card padding="p-5" className="gap-4">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Client & Residence</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField label="Client / Family Member" value={request.client} />
                <DetailField label="Residence" value={request.residence} />
                <DetailField label="Requested By" value={request.requestedBy} />
                <DetailField label="Relationship" value={request.relationship} />
              </div>
            </Card>

            <Card padding="p-5" className="gap-4">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Schedule & Staff</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField label="Date" value={request.requestedDate} />
                <DetailField label="Time" value={request.time} />
                <DetailField label="Assigned Staff / Transport" value={request.assignedStaff || "Unassigned"} />
                <DetailField label="Reviewed By" value={request.reviewedBy ?? "—"} />
              </div>
            </Card>

            <Card padding="p-5" className="gap-4">
              <RecentDailyLogContext clientName={request.client} entries={logEntries} />
            </Card>

            {(request.details as { notes?: string } | undefined)?.notes && (
              <Card padding="p-5" className="gap-2">
                <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Appointment Notes</h3>
                <p className="font-outfit text-[13px] text-muted-foreground">
                  {(request.details as { notes?: string }).notes}
                </p>
              </Card>
            )}
          </div>
        </ModalBody>

        <ModalFooter
          right={
            isActionable ? (
              <>
                <DialogClose render={<Button type="button" variant="admin-outline" />}>Close</DialogClose>
                <Button
                  type="button"
                  variant="outline"
                  className="border-critical/30 text-critical hover:bg-critical-bg"
                  onClick={() => {
                    onReject(request);
                    onOpenChange(false);
                  }}
                >
                  <X size={15} />
                  Reject
                </Button>
                <Button
                  type="button"
                  variant="admin"
                  onClick={() => {
                    onApprove(request);
                    onOpenChange(false);
                  }}
                >
                  <Check size={15} />
                  Approve
                </Button>
              </>
            ) : (
              <>
                <DialogClose render={<Button type="button" variant="admin-outline" />}>Close</DialogClose>
                <Button type="button" variant="admin" onClick={() => onEdit(request)}>
                  <Pencil size={15} />
                  Edit
                </Button>
              </>
            )
          }
        />
      </div>
    </Modal>
  );
}
