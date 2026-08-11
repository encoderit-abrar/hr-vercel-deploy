"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Info } from "lucide-react";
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
import { shiftFormSchema, type ShiftFormValues } from "../../shiftFormSchema";
import CompletionCard from "./CompletionCard";
import StepIcon, { type StepIconName } from "./StepIcon";
import NotificationsStep from "./steps/NotificationsStep";
import OpenShiftStep from "./steps/OpenShiftStep";
import RecurringStep from "./steps/RecurringStep";
import ShiftInformationStep from "./steps/ShiftInformationStep";
import StaffAssignmentStep from "./steps/StaffAssignmentStep";

export interface ShiftFormModalProps {
  open: boolean;
  mode: "create" | "edit";
  defaultValues: ShiftFormValues;
  onOpenChange: (open: boolean) => void;
  onSave: (values: ShiftFormValues) => void;
}

const STEP_ORDER = [
  "shiftInfo",
  "staffAssignment",
  "openShift",
  "recurring",
  "notifications",
] as const;
type StepId = (typeof STEP_ORDER)[number];

const STEP_FIELDS: Record<StepId, (keyof ShiftFormValues)[]> = {
  shiftInfo: ["residence", "shiftType", "shiftDate", "requiredRole", "startTime", "endTime"],
  staffAssignment: [],
  openShift: [],
  recurring: [],
  notifications: [],
};

const STEPS: { id: StepId; label: string; description: string; icon: StepIconName }[] = [
  { id: "shiftInfo", label: "Shift Information", description: "Timing & residence", icon: "shiftInfo" },
  { id: "staffAssignment", label: "Staff Assignment", description: "Assign or leave open", icon: "staffAssignment" },
  { id: "openShift", label: "Open Shift", description: "Bidding & eligibility", icon: "openShift" },
  { id: "recurring", label: "Recurring", description: "Repeat pattern", icon: "recurring" },
  { id: "notifications", label: "Notifications", description: "Alerts & reminders", icon: "notifications" },
];

function isFieldFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

export default function ShiftFormModal({
  open,
  mode,
  defaultValues,
  onOpenChange,
  onSave,
}: ShiftFormModalProps) {
  const [activeStep, setActiveStep] = useState<StepId>("shiftInfo");
  const [wasOpen, setWasOpen] = useState(open);

  const {
    control,
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ShiftFormValues>({
    resolver: zodResolver(shiftFormSchema),
    defaultValues,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setActiveStep("shiftInfo");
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

  const submitShift = (formValues: ShiftFormValues) => {
    onSave(formValues);
    onOpenChange(false);
  };

  const goToStep = (stepId: string) => setActiveStep(stepId as StepId);

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form
        onSubmit={handleSubmit(submitShift)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader
          icon={<StepIcon name="shiftInfo" tone="active" />}
          iconClassName="!size-9 sm:!size-11 !rounded-[10px] sm:!rounded-[12px] !bg-transparent !p-0 [&_svg]:!size-full"
          title={mode === "create" ? "Add New Record" : "Edit Shift"}
          description="Create a new staff shift record — configure timing, assign staff, and scheduling rules."
          statusBar={
            <div className="flex items-start gap-2 bg-muted/50 px-3.5 py-[11px] border-b border-[#E4E8ED]">
              <Info size={14} className="mt-0.5 shrink-0 text-muted-foreground" />
              <span className="font-outfit text-[12px] text-muted-foreground">
                <span className="font-semibold text-destructive">*</span>{" "}
                Required fields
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
            {activeStep === "shiftInfo" && (
              <ShiftInformationStep
                control={control}
                register={register}
                errors={errors}
                setValue={setValue}
              />
            )}
            {activeStep === "staffAssignment" && (
              <StaffAssignmentStep
                control={control}
                register={register}
                errors={errors}
                setValue={setValue}
              />
            )}
            {activeStep === "openShift" && (
              <OpenShiftStep
                control={control}
                register={register}
                errors={errors}
                setValue={setValue}
              />
            )}
            {activeStep === "recurring" && (
              <RecurringStep
                control={control}
                register={register}
                errors={errors}
                setValue={setValue}
              />
            )}
            {activeStep === "notifications" && (
              <NotificationsStep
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
                Save Shift
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
