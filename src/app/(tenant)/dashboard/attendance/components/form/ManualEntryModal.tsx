"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  ModalBody,
  ModalBodyContent,
  ModalBodyNav,
} from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import ModalStepNav, {
  type ModalStep,
} from "@/components/shared/modal/ModalStepNav";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import {
  manualEntryFormSchema,
  type ManualEntryFormValues,
} from "../../manualEntryFormSchema";
import CompletionCard from "./CompletionCard";
import StepIcon, { type StepIconName } from "./StepIcon";
import AttendanceDetailsStep from "./steps/AttendanceDetailsStep";
import ApprovalStep from "./steps/ApprovalStep";
import ReasonEvidenceStep from "./steps/ReasonEvidenceStep";
import TimeCorrectionStep from "./steps/TimeCorrectionStep";

const STEP_ORDER = ["details", "timeCorrection", "reasonEvidence", "approval"] as const;
export type ManualEntryStepId = (typeof STEP_ORDER)[number];
type StepId = ManualEntryStepId;

export interface ManualEntryModalProps {
  open: boolean;
  mode: "create" | "edit";
  defaultValues: ManualEntryFormValues;
  /** Step to land on when the modal opens — defaults to the first step. */
  initialStep?: ManualEntryStepId;
  onOpenChange: (open: boolean) => void;
  onSave: (values: ManualEntryFormValues) => void;
}

const STEP_FIELDS: Record<StepId, (keyof ManualEntryFormValues)[]> = {
  details: ["staffName", "residence", "shift"],
  timeCorrection: ["requestedClockIn", "requestedClockOut"],
  reasonEvidence: ["reasonCategory", "reasonNotes"],
  approval: ["approvalStatus"],
};

const STEPS: { id: StepId; label: string; description: string; icon: StepIconName }[] = [
  { id: "details", label: "Attendance Details", description: "Select staff, residence & shift", icon: "details" },
  { id: "timeCorrection", label: "Time Correction", description: "Update clock-in, clock-out & break", icon: "timeCorrection" },
  { id: "reasonEvidence", label: "Reason & Evidence", description: "Explain reason and attach proof", icon: "reason" },
  { id: "approval", label: "Approval", description: "Review approval status & notes", icon: "approval" },
];

function isFieldFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

export default function ManualEntryModal({
  open,
  mode,
  defaultValues,
  initialStep = "details",
  onOpenChange,
  onSave,
}: ManualEntryModalProps) {
  const [activeStep, setActiveStep] = useState<StepId>(initialStep);
  const [wasOpen, setWasOpen] = useState(open);

  const {
    control,
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ManualEntryFormValues>({
    resolver: zodResolver(manualEntryFormSchema),
    defaultValues,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setActiveStep(initialStep);
      reset(defaultValues);
    }
  }

  const values = watch();
  const activeIndex = STEP_ORDER.indexOf(activeStep);

  const isStepComplete = (stepId: StepId) => {
    const fields = STEP_FIELDS[stepId];
    return fields.length > 0 && fields.every((field) => isFieldFilled(values[field]));
  };
  const completedCount = STEP_ORDER.filter(isStepComplete).length;

  const steps: ModalStep[] = STEPS.map((step, index) => {
    const completed = isStepComplete(step.id);
    return {
      ...step,
      completed,
      icon: (
        <StepIcon
          name={step.icon}
          tone={index === activeIndex ? "active" : completed ? "completed" : "default"}
        />
      ),
    };
  });

  const submitEntry = (formValues: ManualEntryFormValues) => {
    onSave(formValues);
    onOpenChange(false);
  };

  const goToStep = (stepId: string) => setActiveStep(stepId as StepId);

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form
        onSubmit={handleSubmit(submitEntry)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader
          icon={<StepIcon name="details" tone="active" />}
          iconClassName="!size-9 sm:!size-11 !rounded-[10px] sm:!rounded-[12px] !bg-transparent !p-0 [&_svg]:!size-full"
          title={mode === "create" ? "Manual Attendance Entry" : "Edit Attendance Entry"}
          description="Create or correct attendance records manually after reviewing staff clock activity."
          statusBar={
            <div className="flex items-start gap-2 bg-warning-bg px-3.5 py-[11px] border-b border-warning/20">
              <AlertTriangle size={14} className="mt-0.5 shrink-0 text-warning" />
              <span className="font-outfit text-[12px] text-warning">
                Manual entries update attendance records and may affect payroll calculations
                after approval.
              </span>
            </div>
          }
        />

        <ModalBody unstyled className="min-h-0 flex-1">
          <ModalBodyNav width="w-full lg:w-[240px]" className="gap-4">
            <ModalStepNav
              steps={steps}
              value={activeStep}
              onValueChange={goToStep}
              density="rich"
              iconVariant="raw"
            />
            <CompletionCard stepNumber={completedCount} totalSteps={STEP_ORDER.length} />
          </ModalBodyNav>

          <ModalBodyContent className="bg-card">
            {activeStep === "details" && (
              <AttendanceDetailsStep
                control={control}
                register={register}
                errors={errors}
                setValue={setValue}
              />
            )}
            {activeStep === "timeCorrection" && (
              <TimeCorrectionStep
                control={control}
                register={register}
                errors={errors}
                setValue={setValue}
              />
            )}
            {activeStep === "reasonEvidence" && (
              <ReasonEvidenceStep
                control={control}
                register={register}
                errors={errors}
                setValue={setValue}
              />
            )}
            {activeStep === "approval" && (
              <ApprovalStep
                control={control}
                register={register}
                errors={errors}
                setValue={setValue}
              />
            )}
          </ModalBodyContent>
        </ModalBody>

        <ModalFooter
          left={
            <span className="font-outfit text-[12px] text-muted-foreground">
              <span className="text-destructive">*</span> Required fields
            </span>
          }
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>
                Cancel
              </DialogClose>
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                Save Correction
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
