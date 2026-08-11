"use client";

import { zodResolver } from "@hookform/resolvers/zod";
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
import { cn } from "@/lib/utils";
import {
  createEmptyLogEntryFormValues,
  logEntryFormSchema,
  RECORD_TYPE_OPTIONS,
  type LogEntryFormValues,
} from "../../logEntryFormSchema";
import CompletionCard from "./CompletionCard";
import EntrySummaryCard from "./EntrySummaryCard";
import StepIcon, { type StepIconName } from "./StepIcon";
import CareDetailsStep from "./steps/CareDetailsStep";
import ContextStep from "./steps/ContextStep";
import FollowUpStep from "./steps/FollowUpStep";
import ImportantNotesStep from "./steps/ImportantNotesStep";
import NotesChecklistStep from "./steps/NotesChecklistStep";

export interface LogEntryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (values: LogEntryFormValues) => void;
}

type DailyLogStepId = "context" | "careDetails" | "notesChecklist";
type HandoverStepId = "context" | "importantNotes" | "followUp";
type StepId = DailyLogStepId | HandoverStepId;

const DAILY_LOG_STEPS: { id: DailyLogStepId; label: string; description: string; icon: StepIconName }[] = [
  { id: "context", label: "Context", description: "Select residence, client & staff", icon: "context" },
  { id: "careDetails", label: "Care Details", description: "Record condition and activities", icon: "careDetails" },
  { id: "notesChecklist", label: "Notes & Checklist", description: "Add observations and completion", icon: "checklist" },
];

const HANDOVER_STEPS: { id: HandoverStepId; label: string; description: string; icon: StepIconName }[] = [
  { id: "context", label: "Context", description: "Select residence & responsible staff", icon: "context" },
  { id: "importantNotes", label: "Important Notes", description: "Communicate critical shift info", icon: "importantNotes" },
  { id: "followUp", label: "Follow-up", description: "Assign tasks and required actions", icon: "checklist" },
];

const DAILY_LOG_STEP_FIELDS: Record<DailyLogStepId, (keyof LogEntryFormValues)[]> = {
  context: ["residence", "client", "staff"],
  careDetails: ["mood", "activities"],
  notesChecklist: ["behaviorNotes"],
};

const HANDOVER_STEP_FIELDS: Record<HandoverStepId, (keyof LogEntryFormValues)[]> = {
  context: ["residence", "fromStaff"],
  importantNotes: ["importantNotes"],
  followUp: [],
};

function isFieldFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

export default function LogEntryModal({ open, onOpenChange, onSave }: LogEntryModalProps) {
  const [activeStep, setActiveStep] = useState<StepId>("context");
  const [wasOpen, setWasOpen] = useState(open);

  const {
    control,
    register,
    handleSubmit,
    reset,
    watch,
    getValues,
    setValue,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<LogEntryFormValues>({
    resolver: zodResolver(logEntryFormSchema),
    defaultValues: createEmptyLogEntryFormValues(),
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setActiveStep("context");
      reset(createEmptyLogEntryFormValues());
    }
  }

  const values = watch();
  const isDailyLog = values.recordType === "Daily Log";
  const steps = isDailyLog ? DAILY_LOG_STEPS : HANDOVER_STEPS;
  const stepFields = isDailyLog ? DAILY_LOG_STEP_FIELDS : HANDOVER_STEP_FIELDS;
  const activeIndex = steps.findIndex((step) => step.id === activeStep);

  const isStepComplete = (stepId: StepId) => {
    const fields = stepFields[stepId as keyof typeof stepFields] ?? [];
    return fields.length > 0 && fields.every((field) => isFieldFilled(values[field]));
  };
  const completedCount = steps.filter((step) => isStepComplete(step.id)).length;

  const stepNavItems: ModalStep[] = steps.map((step, index) => {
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

  const selectRecordType = (recordType: LogEntryFormValues["recordType"]) => {
    if (recordType === values.recordType) return;
    reset({ ...createEmptyLogEntryFormValues(recordType) });
    setActiveStep("context");
  };

  const goToStep = (stepId: string) => setActiveStep(stepId as StepId);

  const submitEntry = (formValues: LogEntryFormValues) => {
    const finalValues =
      formValues.recordType === "Daily Log"
        ? { ...formValues, submissionStatus: "Submitted" }
        : formValues;
    onSave(finalValues);
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    onSave({ ...getValues(), submissionStatus: "Draft" });
    onOpenChange(false);
  };

  const props = { control, register, errors, setValue };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form
        onSubmit={handleSubmit(submitEntry)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader
          icon={<StepIcon name="context" tone="active" />}
          iconClassName="!size-9 sm:!size-11 !rounded-[10px] sm:!rounded-[12px] !bg-transparent !p-0 [&_svg]:!size-full"
          title="New Log Entry"
          description="Create daily care documentation or prepare shift handover notes for staff communication."
        />

        <div className="flex shrink-0 flex-col gap-2 border-b border-border p-4 sm:flex-row sm:p-5">
          {RECORD_TYPE_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => selectRecordType(option.value)}
              className={cn(
                "flex flex-1 items-start gap-2.5 rounded-[11px] border p-3.5 text-left transition-colors",
                values.recordType === option.value
                  ? "border-secondary bg-secondary/5"
                  : "border-border bg-card hover:bg-muted/50",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border-2",
                  values.recordType === option.value ? "border-secondary" : "border-border",
                )}
              >
                {values.recordType === option.value && (
                  <span className="size-2 rounded-full bg-secondary" />
                )}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="font-outfit text-[14px] font-semibold text-primary-navy-dark">
                  {option.label}
                </span>
                <span className="font-outfit text-[12px] text-muted-foreground">
                  {option.description}
                </span>
              </span>
            </button>
          ))}
        </div>

        <ModalBody unstyled className="min-h-0 flex-1">
          <ModalBodyNav width="w-full lg:w-[240px]" className="gap-4">
            <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
              {isDailyLog ? "Daily Log Workflow" : "Shift Handover Workflow"}
            </span>
            <ModalStepNav
              steps={stepNavItems}
              value={activeStep}
              onValueChange={goToStep}
              density="rich"
              iconVariant="raw"
            />
            <CompletionCard stepNumber={completedCount} totalSteps={steps.length} />
          </ModalBodyNav>

          <ModalBodyContent className="bg-card">
            {activeStep === "context" && <ContextStep {...props} />}
            {isDailyLog && activeStep === "careDetails" && <CareDetailsStep {...props} />}
            {isDailyLog && activeStep === "notesChecklist" && <NotesChecklistStep {...props} />}
            {!isDailyLog && activeStep === "importantNotes" && <ImportantNotesStep {...props} />}
            {!isDailyLog && activeStep === "followUp" && <FollowUpStep {...props} />}
          </ModalBodyContent>

          <div className="w-full border-t border-border p-3 sm:w-[260px] sm:shrink-0 sm:border-t-0 sm:border-l sm:p-4">
            <EntrySummaryCard values={values} />
          </div>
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
              {isDailyLog && (
                <Button type="button" variant="admin-outline" onClick={handleSaveDraft}>
                  Save Draft
                </Button>
              )}
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                {isDailyLog ? "Submit Log" : "Save Handover"}
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
