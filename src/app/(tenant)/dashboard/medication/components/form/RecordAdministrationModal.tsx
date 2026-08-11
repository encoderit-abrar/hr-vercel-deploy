"use client";

import { zodResolver } from "@hookform/resolvers/zod";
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
import type { MedicationEntry, MedicationRecordType } from "../../data";
import {
  recordAdministrationFormSchema,
  type RecordAdministrationFormValues,
} from "../../recordAdministrationFormSchema";
import FormProgressCard from "./FormProgressCard";
import MedicationSummaryCard from "./MedicationSummaryCard";
import StepIcon, { type StepIconName } from "./StepIcon";
import AdministrationDetailsStep from "./steps/AdministrationDetailsStep";
import DocumentationStep from "./steps/DocumentationStep";
import MedicationInformationStep from "./steps/MedicationInformationStep";
import SafetyCheckStep from "./steps/SafetyCheckStep";

export interface RecordAdministrationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  defaultValues: RecordAdministrationFormValues;
  editingEntry?: MedicationEntry;
  onSave: (values: RecordAdministrationFormValues, existing?: MedicationEntry) => void;
}

const STEP_ORDER = ["medicationInformation", "administrationDetails", "safetyCheck", "documentation"] as const;
type StepId = (typeof STEP_ORDER)[number];

const STEP_FIELDS: Record<StepId, (keyof RecordAdministrationFormValues)[]> = {
  medicationInformation: ["residentName", "residence", "medication", "dosage", "scheduledTime", "administrationDate"],
  administrationDetails: ["administrationStatus", "actualTime", "administeredByName"],
  safetyCheck: [],
  documentation: [],
};

const STEPS: { id: StepId; label: string; description: string; icon: StepIconName }[] = [
  { id: "medicationInformation", label: "Medication Information", description: "Resident, medication & dose", icon: "medicationInformation" },
  { id: "administrationDetails", label: "Administration Details", description: "Outcome, time & administered by", icon: "administrationDetails" },
  { id: "safetyCheck", label: "Safety Check", description: "Confirm the five rights", icon: "safetyCheck" },
  { id: "documentation", label: "Documentation", description: "Evidence & final notes", icon: "documentation" },
];

const STEP_TIPS: Record<StepId, string> = {
  medicationInformation:
    "Follows the 5 rights of medication administration. Entries are timestamped and audit-logged.",
  administrationDetails: "Actual administration time is logged separately from the scheduled time.",
  safetyCheck: "All five rights must be confirmed before this record can be marked compliant.",
  documentation: "Attach a signed MAR, dose photo, or other evidence to support this record.",
};

function isFieldFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

export default function RecordAdministrationModal({
  open,
  onOpenChange,
  mode,
  defaultValues,
  editingEntry,
  onSave,
}: RecordAdministrationModalProps) {
  const [activeStep, setActiveStep] = useState<StepId>("medicationInformation");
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
  } = useForm<RecordAdministrationFormValues>({
    resolver: zodResolver(recordAdministrationFormSchema),
    defaultValues,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setActiveStep("medicationInformation");
      reset(defaultValues);
    }
  }

  const values = watch();
  const activeIndex = STEP_ORDER.indexOf(activeStep);
  const isLastStep = activeStep === "documentation";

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

  const submitRecord = (formValues: RecordAdministrationFormValues) => {
    onSave(formValues, editingEntry);
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    onSave(getValues(), editingEntry);
    onOpenChange(false);
  };

  const goToStep = (stepId: string) => setActiveStep(stepId as StepId);

  const handleNext = async () => {
    const valid = await trigger(STEP_FIELDS[activeStep]);
    if (!valid) return;
    if (activeIndex < STEP_ORDER.length - 1) {
      setActiveStep(STEP_ORDER[activeIndex + 1]);
    }
  };

  const props = { control, register, errors, setValue };
  const recordType: MedicationRecordType = values.recordType;

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form onSubmit={handleSubmit(submitRecord)} className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<StepIcon name="medicationInformation" tone="active" />}
          iconClassName="!size-9 sm:!size-11 !rounded-[10px] sm:!rounded-[12px] !bg-transparent !p-0 [&_svg]:!size-full"
          title={mode === "create" ? "Record Administration" : "Edit Administration Record"}
          description="Record medication administration details, verify dosage, and maintain compliance records."
          badge={
            <Tags variant="info" size="sm" shape="pill">
              {recordType} · #ADM-{editingEntry ? editingEntry.id.slice(-4).toUpperCase() : "NEW"}
            </Tags>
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
            <FormProgressCard
              stepNumber={activeIndex + 1}
              totalSteps={STEP_ORDER.length}
              tip={STEP_TIPS[activeStep]}
            />
          </ModalBodyNav>

          <ModalBodyContent className="bg-card">
            {activeStep === "medicationInformation" && <MedicationInformationStep {...props} />}
            {activeStep === "administrationDetails" && <AdministrationDetailsStep {...props} />}
            {activeStep === "safetyCheck" && <SafetyCheckStep {...props} />}
            {activeStep === "documentation" && <DocumentationStep {...props} />}
          </ModalBodyContent>

          <ModalBodySidePanel>
            <MedicationSummaryCard values={values} />
          </ModalBodySidePanel>
        </ModalBody>

        <ModalFooter
          left={
            <span className="font-outfit text-[12px] text-muted-foreground">
              <span className="text-destructive">*</span> Required fields · {completedCount} of{" "}
              {STEP_ORDER.length} steps complete
            </span>
          }
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>
                Cancel
              </DialogClose>
              <Button type="button" variant="admin-outline" onClick={handleSaveDraft}>
                Save Draft
              </Button>
              {isLastStep ? (
                <Button type="submit" variant="admin" disabled={isSubmitting}>
                  Complete Administration
                </Button>
              ) : (
                <Button type="button" variant="admin" onClick={handleNext}>
                  Next: {STEPS[activeIndex + 1].label}
                </Button>
              )}
            </>
          }
        />
      </form>
    </Modal>
  );
}
