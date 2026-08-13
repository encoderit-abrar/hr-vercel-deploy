"use client";

import { Download, FileText, Pencil, ShieldCheck } from "lucide-react";

import Card from "@/components/shared/Card";
import { ModalBody } from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { ComplianceIssue, IssueSeverity, IssueStatus } from "../../data";
import { complianceIssueToRecord } from "../../complianceFindingSchema";
import ResolutionJourney from "./ResolutionJourney";

const SEVERITY_VARIANT: Record<IssueSeverity, "danger" | "warning" | "cyan" | "info"> = {
  Critical: "danger",
  High: "warning",
  Medium: "cyan",
  Low: "info",
};

const STATUS_VARIANT: Record<IssueStatus, "neutral" | "info" | "success"> = {
  Open: "neutral",
  "In Progress": "info",
  Resolved: "success",
  Closed: "success",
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

export interface ComplianceFindingDetailModalProps {
  issue: ComplianceIssue | null;
  onOpenChange: (open: boolean) => void;
  onEdit: (issue: ComplianceIssue) => void;
  onCreateTask: (issue: ComplianceIssue) => void;
}

export default function ComplianceFindingDetailModal({
  issue,
  onOpenChange,
  onEdit,
  onCreateTask,
}: ComplianceFindingDetailModalProps) {
  const open = issue !== null;

  if (!issue) return null;

  const record = complianceIssueToRecord(issue);

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="lg" tall>
      <div className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<ShieldCheck />}
          iconClassName="bg-secondary text-white"
          title="Compliance Finding"
          description={`${record.category} · ${record.residence} · Created ${record.createdDate || "—"}`}
          badge={
            <>
              <Tags variant={SEVERITY_VARIANT[record.severity]}>{record.severity} Risk</Tags>
              <Tags variant={STATUS_VARIANT[record.reviewStatus]}>{record.reviewStatus}</Tags>
            </>
          }
        />

        <ModalBody>
          <div className="flex flex-col gap-4">
            <Card padding="p-5" className="gap-4">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Overview</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField label="Category" value={record.category} />
                <DetailField label="Residence" value={record.residence} />
                <DetailField label="Related Client" value={record.clientName ?? ""} />
                <DetailField
                  label="Related Staff"
                  value={record.staffNames.length ? `${record.staffNames.length} staff` : "Not linked"}
                />
                <DetailField label="Source Record" value={record.sourceRecordLabel} />
                <DetailField label="Severity" value={record.severity} />
              </div>
            </Card>

            <Card padding="p-5" className="gap-4">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Assigned Owner</h3>
              {record.assignedToName ? (
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[12px] font-bold text-secondary">
                    {initialsOf(record.assignedToName)}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
                      {record.assignedToName}
                    </span>
                    <span className="font-outfit text-[11.5px] text-muted-foreground">{record.assignedToRole || "—"}</span>
                  </div>
                  <DetailField label="Due Date" value={record.correctiveActionDueDate ?? ""} />
                </div>
              ) : (
                <p className="font-outfit text-[13px] text-muted-foreground">No owner assigned yet.</p>
              )}
            </Card>

            <Card padding="p-5" className="gap-2">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Issue Details</h3>
              <p className="font-outfit text-[13px] text-muted-foreground">{record.description || "No description provided."}</p>
            </Card>

            <Card padding="p-5" className="gap-4">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Corrective Action</h3>
              <p className="font-outfit text-[13px] text-muted-foreground">
                {record.correctiveActionDescription || "No corrective action recorded yet."}
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField label="Task Owner" value={record.assignedToName ?? ""} />
                <DetailField label="Due Date" value={record.correctiveActionDueDate ?? ""} />
                <DetailField label="Priority" value={record.priority ?? ""} />
                <div className="flex flex-col gap-1">
                  <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">Status</span>
                  <Tags
                    variant={record.correctiveActionStatus === "Completed" ? "success" : "neutral"}
                    size="sm"
                    className="w-fit"
                  >
                    {record.correctiveActionStatus}
                  </Tags>
                </div>
              </div>
            </Card>

            <Card padding="p-5" className="gap-3">
              <div className="flex flex-col gap-0.5">
                <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Evidence Files</h3>
                <span className="font-outfit text-[11.5px] text-muted-foreground">
                  {record.evidenceFilesSnapshot.length} document{record.evidenceFilesSnapshot.length === 1 ? "" : "s"} attached to this finding
                </span>
              </div>
              {record.evidenceFilesSnapshot.length === 0 ? (
                <p className="font-outfit text-[12.5px] text-muted-foreground">No evidence uploaded yet.</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {record.evidenceFilesSnapshot.map((file) => (
                    <div key={file.name} className="flex items-center gap-2.5 rounded-[10px] border border-border p-2.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-muted text-muted-foreground">
                        <FileText size={14} />
                      </span>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
                          {file.name}
                        </span>
                        <span className="font-outfit text-[11px] text-muted-foreground">
                          {file.size} · {file.uploadedBy}
                        </span>
                      </div>
                      <Download size={14} className="shrink-0 text-muted-foreground" />
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card padding="p-5" className="gap-3">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Reviewer</h3>
              {record.reviewerName ? (
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[12px] font-bold text-secondary">
                    {initialsOf(record.reviewerName)}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
                      {record.reviewerName}
                    </span>
                    <span className="font-outfit text-[11.5px] text-muted-foreground">
                      {record.reviewerRole}
                      {record.reviewSignedOffDate ? ` · Reviewed ${record.reviewSignedOffDate}` : ""}
                    </span>
                  </div>
                  <Tags variant={record.reviewSignedOffDate ? "success" : "warning"} size="sm">
                    {record.reviewSignedOffDate ? "Signed Off" : "Pending"}
                  </Tags>
                </div>
              ) : (
                <p className="font-outfit text-[13px] text-muted-foreground">No reviewer assigned yet.</p>
              )}
            </Card>

            <Card padding="p-5" className="gap-3">
              <div className="flex flex-col gap-0.5">
                <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Audit History</h3>
                <span className="font-outfit text-[11.5px] text-muted-foreground">
                  Immutable trail of every action taken
                </span>
              </div>
              {record.auditTimeline.length === 0 ? (
                <p className="font-outfit text-[12.5px] text-muted-foreground">No activity recorded yet.</p>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {record.auditTimeline.map((entry, index) => (
                    <div key={`${entry.action}-${index}`} className="flex items-start gap-2.5">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-secondary" />
                      <div className="flex min-w-0 flex-col">
                        <span className="font-outfit text-[12.5px] text-foreground">{entry.action}</span>
                        <span className="font-outfit text-[11px] text-muted-foreground">{entry.timestamp}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card padding="p-5" className="gap-3">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Resolution Journey</h3>
              <ResolutionJourney currentStage={record.resolutionStage} lastUpdatedLabel={record.lastUpdatedLabel} />
            </Card>
          </div>
        </ModalBody>

        <ModalFooter
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>Close</DialogClose>
              <Button type="button" variant="admin-outline" onClick={() => {}}>
                <Download size={15} />
                Export Report
              </Button>
              <Button type="button" variant="admin-outline" onClick={() => onCreateTask(issue)}>
                Create Task
              </Button>
              <Button type="button" variant="admin" onClick={() => onEdit(issue)}>
                <Pencil size={15} />
                Edit Finding
              </Button>
            </>
          }
        />
      </div>
    </Modal>
  );
}
