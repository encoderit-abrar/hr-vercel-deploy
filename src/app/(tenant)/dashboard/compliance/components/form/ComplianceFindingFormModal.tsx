"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ClipboardList, Link2, ShieldCheck, Upload, Wrench } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  ModalBody,
  ModalBodyContent,
  ModalBodyNav,
  ModalBodySidePanel,
} from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import ModalStepNav, { type ModalStep } from "@/components/shared/modal/ModalStepNav";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { ComplianceIssue } from "../../data";
import {
  complianceFindingFormSchema,
  type AuditTimelineEntry,
  type ComplianceFindingFormValues,
  type ComplianceFindingRecord,
} from "../../complianceFindingSchema";
import CorrectiveActionStep from "./steps/CorrectiveActionStep";
import EvidenceReviewStep from "./steps/EvidenceReviewStep";
import FindingDetailsStep from "./steps/FindingDetailsStep";
import RecordSourceStep from "./steps/RecordSourceStep";
import LiveComplianceSummaryPanel from "./LiveComplianceSummaryPanel";
import RelationshipSummaryPanel from "./RelationshipSummaryPanel";

export interface ComplianceFindingFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  defaultValues: ComplianceFindingFormValues;
  editingIssue?: ComplianceIssue;
  onSave: (values: ComplianceFindingFormValues, existing?: ComplianceIssue) => void;
  onCreateCorrectiveTask: (values: ComplianceFindingFormValues, existing?: ComplianceIssue) => void;
}

const STEP_ORDER = ["findingDetails", "recordSource", "correctiveAction", "evidenceReview"] as const;
type StepId = (typeof STEP_ORDER)[number];

const STEP_FIELDS: Record<StepId, (keyof ComplianceFindingFormValues)[]> = {
  findingDetails: ["category", "residence", "sourceRecordType", "sourceRecordId", "issueOrigin", "severity", "riskContext", "description"],
  recordSource: [],
  correctiveAction: ["correctiveActionDescription", "assignedToId", "correctiveActionDueDate", "priority"],
  evidenceReview: ["reviewerId", "reviewStatus"],
};

const STEPS: { id: StepId; label: string; description: string; icon: typeof ClipboardList }[] = [
  { id: "findingDetails", label: "Finding Details", description: "Category, source & risk", icon: ClipboardList },
  { id: "recordSource", label: "Record Source", description: "Link source records", icon: Link2 },
  { id: "correctiveAction", label: "Corrective Action", description: "Assign & schedule", icon: Wrench },
  { id: "evidenceReview", label: "Evidence & Review", description: "Attach & assign reviewer", icon: Upload },
];

function isFieldFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

export default function ComplianceFindingFormModal({
  open,
  onOpenChange,
  mode,
  defaultValues,
  editingIssue,
  onSave,
  onCreateCorrectiveTask,
}: ComplianceFindingFormModalProps) {
  const [activeStep, setActiveStep] = useState<StepId>("findingDetails");
  const [wasOpen, setWasOpen] = useState(open);

  const {
    control,
    register,
    handleSubmit,
    getValues,
    reset,
    watch,
    trigger,
    setValue,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ComplianceFindingFormValues>({
    resolver: zodResolver(complianceFindingFormSchema),
    defaultValues,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setActiveStep("findingDetails");
      reset(defaultValues);
    }
  }

  const values = watch();
  const activeIndex = STEP_ORDER.indexOf(activeStep);
  const auditTimeline = ((editingIssue?.details as ComplianceFindingRecord | undefined)?.auditTimeline ?? []) as AuditTimelineEntry[];
  const isResolved = editingIssue?.status === "Resolved" || editingIssue?.status === "Closed";

  const isStepComplete = (stepId: StepId) => {
    const fields = STEP_FIELDS[stepId];
    return fields.length > 0 && fields.every((field) => isFieldFilled(values[field]));
  };
  const completedCount = STEP_ORDER.filter(isStepComplete).length;

  const steps: ModalStep[] = [
    ...STEPS.map((step) => ({
      id: step.id,
      label: step.label,
      description: step.description,
      completed: isStepComplete(step.id),
      icon: <step.icon size={15} />,
    })),
    {
      id: "resolution",
      label: "Resolution",
      description: isResolved ? "View resolution summary" : "Available once resolved",
      disabled: !isResolved,
      icon: <CheckCircle2 size={15} />,
    },
  ];

  const goToStep = (stepId: string) => {
    if (stepId === "resolution") return;
    setActiveStep(stepId as StepId);
  };

  const submitFinding = (formValues: ComplianceFindingFormValues) => {
    onSave(formValues, editingIssue);
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    onSave(getValues(), editingIssue);
    onOpenChange(false);
  };

  const handleCreateCorrectiveTask = async () => {
    const valid = await trigger(STEP_FIELDS.correctiveAction);
    if (!valid) {
      setActiveStep("correctiveAction");
      return;
    }
    onCreateCorrectiveTask(getValues(), editingIssue);
  };

  const handleMarkResolved = async () => {
    const valid = await trigger();
    if (!valid) return;
    setValue("reviewStatus", "Resolved");
    onSave({ ...getValues(), reviewStatus: "Resolved" }, editingIssue);
    onOpenChange(false);
  };

  const stepProps = { control, register, errors, setValue };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form onSubmit={handleSubmit(submitFinding)} className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<ShieldCheck />}
          iconClassName="bg-secondary text-white"
          title={mode === "create" ? "Create Compliance Finding" : "Edit Compliance Finding"}
          description="Record compliance issues, assign corrective actions, and track resolution progress."
          badge={
            <Tags variant="neutral" size="sm" shape="pill">
              {editingIssue?.findingId ?? "Draft"}
            </Tags>
          }
        />

        <ModalBody unstyled className="min-h-0 flex-1">
          <ModalBodyNav width="w-full lg:w-[240px]" className="gap-4">
            <ModalStepNav steps={steps} value={activeStep} onValueChange={goToStep} density="rich" />
            <div className="mt-auto rounded-[12px] border border-border bg-card p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                  Progress
                </span>
                <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                  Step {activeIndex + 1} of {STEP_ORDER.length}
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-secondary transition-[width]"
                  style={{ width: `${Math.round(((activeIndex + 1) / STEP_ORDER.length) * 100)}%` }}
                />
              </div>
            </div>
          </ModalBodyNav>

          <ModalBodyContent className="bg-card">
            {activeStep === "findingDetails" && <FindingDetailsStep {...stepProps} />}
            {activeStep === "recordSource" && <RecordSourceStep {...stepProps} />}
            {activeStep === "correctiveAction" && <CorrectiveActionStep {...stepProps} />}
            {activeStep === "evidenceReview" && <EvidenceReviewStep {...stepProps} auditTimeline={auditTimeline} />}
          </ModalBodyContent>

          <ModalBodySidePanel>
            {activeStep === "recordSource" ? (
              <RelationshipSummaryPanel linkedRecords={values.linkedRecords} />
            ) : (
              <LiveComplianceSummaryPanel values={values} />
            )}
          </ModalBodySidePanel>
        </ModalBody>

        <ModalFooter
          left={
            <span className="font-outfit text-[12px] text-muted-foreground">
              {completedCount} of {STEP_ORDER.length} steps complete
            </span>
          }
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>Cancel</DialogClose>
              <Button
                type="button"
                variant="admin-outline"
                onClick={handleSaveDraft}
                className="border-transparent bg-[#F1F4F6] text-[#3A4A62] hover:bg-[#E3E8ED]"
              >
                Save Draft
              </Button>
              <Button type="button" variant="admin-outline" onClick={handleCreateCorrectiveTask}>
                Create Corrective Task
              </Button>
              <Button type="button" variant="admin" onClick={handleMarkResolved} disabled={isSubmitting}>
                <CheckCircle2 size={15} />
                Mark Resolved
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
