"use client";

import { Pencil, ShieldAlert } from "lucide-react";

import Card from "@/components/shared/Card";
import { ModalBody } from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type {
  CaseStatus,
  IncidentEntry,
  IncidentSeverity,
  SupervisorReviewStatus,
} from "../../data";

const SEVERITY_VARIANT: Record<IncidentSeverity, "danger" | "warning" | "cyan" | "info"> = {
  Critical: "danger",
  High: "warning",
  Medium: "cyan",
  Low: "info",
};

const SUPERVISOR_VARIANT: Record<SupervisorReviewStatus, "info" | "success" | "warning"> = {
  Reviewing: "info",
  Approved: "success",
  Pending: "warning",
};

const CASE_STATUS_VARIANT: Record<CaseStatus, "neutral" | "info" | "cyan"> = {
  Draft: "neutral",
  Submitted: "info",
  "Under Investigation": "cyan",
};

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">{label}</span>
      <span className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">{value || "—"}</span>
    </div>
  );
}

export interface IncidentDetailModalProps {
  incident: IncidentEntry | null;
  onOpenChange: (open: boolean) => void;
  onEdit: (incident: IncidentEntry) => void;
}

export default function IncidentDetailModal({ incident, onOpenChange, onEdit }: IncidentDetailModalProps) {
  const open = incident !== null;

  if (!incident) return null;

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="lg">
      <div className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<ShieldAlert />}
          iconClassName="bg-critical text-white"
          title={incident.type}
          description={`${incident.incidentId} · ${incident.client} · ${incident.residence}`}
          badge={<Tags variant={SEVERITY_VARIANT[incident.severity]}>{incident.severity.toUpperCase()}</Tags>}
        />

        <ModalBody>
          <div className="flex flex-col gap-4">
            <Card padding="p-5" className="gap-4">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Incident Details</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField label="Client" value={incident.client} />
                <DetailField label="Residence" value={incident.residence} />
                <DetailField label="Date" value={incident.date} />
                <DetailField label="Time" value={incident.time} />
              </div>
            </Card>

            <Card padding="p-5" className="gap-2">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Description</h3>
              <p className="font-outfit text-[13px] text-muted-foreground">{incident.description}</p>
            </Card>

            <Card padding="p-5" className="gap-4">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Review Status</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">
                    Supervisor
                  </span>
                  <Tags variant={SUPERVISOR_VARIANT[incident.supervisorStatus]} className="w-fit">
                    {incident.supervisorStatus.toUpperCase()}
                  </Tags>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">
                    Case Status
                  </span>
                  <Tags variant={CASE_STATUS_VARIANT[incident.caseStatus]} dot className="w-fit">
                    {incident.caseStatus}
                  </Tags>
                </div>
              </div>
            </Card>
          </div>
        </ModalBody>

        <ModalFooter
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>Close</DialogClose>
              <Button type="button" variant="admin" onClick={() => onEdit(incident)}>
                <Pencil size={15} />
                Edit
              </Button>
            </>
          }
        />
      </div>
    </Modal>
  );
}
