"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Info, UserRoundPlus } from "lucide-react";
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
  clientFormSchema,
  createEmptyClientFormValues,
  type ClientFormValues,
} from "../../formSchema";
import CompletionCard from "./CompletionCard";
import StepIcon, { type StepIconName } from "./StepIcon";
import BasicInfoStep from "./steps/BasicInfoStep";
import CarePlanningStep from "./steps/CarePlanningStep";
import FamilyGuardianStep from "./steps/FamilyGuardianStep";
import MedicalInformationStep from "./steps/MedicalInformationStep";
import ResidenceAssignmentStep from "./steps/ResidenceAssignmentStep";

export interface ClientFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateClient: (values: ClientFormValues) => void;
}

const STEP_ORDER = ["basic", "residence", "family", "medical", "care"] as const;
type StepId = (typeof STEP_ORDER)[number];

const STEP_FIELDS: Record<StepId, (keyof ClientFormValues)[]> = {
  basic: ["fullName", "dob", "careLevel", "status"],
  residence: ["currentResidence", "admissionDate"],
  family: [],
  medical: [],
  care: [],
};

const STEPS: { id: StepId; label: string; description: string; icon: StepIconName }[] = [
  { id: "basic", label: "Basic Information", description: "Personal details", icon: "basic" },
  {
    id: "residence",
    label: "Residence Assignment",
    description: "Assignment details",
    icon: "residence",
  },
  { id: "family", label: "Family / Guardian", description: "Family / contact", icon: "family" },
  {
    id: "medical",
    label: "Medical Information",
    description: "Health information",
    icon: "medical",
  },
  { id: "care", label: "Care Planning", description: "Goals & progress", icon: "care" },
];

export default function ClientFormModal({
  open,
  onOpenChange,
  onCreateClient,
}: ClientFormModalProps) {
  const [activeStep, setActiveStep] = useState<StepId>("basic");
  const [wasOpen, setWasOpen] = useState(open);

  const {
    control,
    register,
    handleSubmit,
    getValues,
    reset,
    trigger,
    watch,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ClientFormValues>({
    resolver: zodResolver(clientFormSchema),
    defaultValues: createEmptyClientFormValues(),
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setActiveStep("basic");
      reset(createEmptyClientFormValues());
    }
  }

  const values = watch();
  const activeIndex = STEP_ORDER.indexOf(activeStep);
  const isLastStep = activeStep === "care";

  const isStepComplete = (stepId: StepId) => {
    const fields = STEP_FIELDS[stepId];
    return fields.length > 0 && fields.every((field) => Boolean(values[field]));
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

  const submitClient = (values: ClientFormValues) => {
    onCreateClient(values);
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    submitClient({ ...getValues(), status: "Pending" });
  };

  const goToStep = (stepId: string) => setActiveStep(stepId as StepId);

  const handleBack = () => {
    if (activeIndex > 0) setActiveStep(STEP_ORDER[activeIndex - 1]);
  };

  const handleNext = async () => {
    const valid = await trigger(STEP_FIELDS[activeStep]);
    if (!valid) return;
    if (activeIndex < STEP_ORDER.length - 1) {
      setActiveStep(STEP_ORDER[activeIndex + 1]);
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      size="2xl"
      tall
      isDirty={isDirty}
    >
      <form
        onSubmit={handleSubmit(submitClient)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader
          icon={<UserRoundPlus />}
          title="Add New Client"
          description="Create a secure client profile, assign residence details, and capture family, medical, and care planning information."
          statusBar={
            <div className="flex items-start gap-2  bg-muted/50 px-3.5 py-[11px] border-b border-[#E4E8ED]">
              <Info
                size={14}
                className="mt-0.5 shrink-0 text-muted-foreground"
              />
              <span className="font-outfit text-[12px] text-muted-foreground">
                <span className="font-semibold text-destructive">*</span>{" "}
                Required fields · Client records feed daily logs, MAR,
                incidents, appointments, documents, and reports.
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
            <CompletionCard
              stepNumber={completedCount}
              totalSteps={STEP_ORDER.length}
            />
          </ModalBodyNav>

          <ModalBodyContent className="bg-card">
            {activeStep === "basic" && (
              <BasicInfoStep
                control={control}
                register={register}
                errors={errors}
              />
            )}
            {activeStep === "residence" && (
              <ResidenceAssignmentStep
                control={control}
                register={register}
                errors={errors}
              />
            )}
            {activeStep === "family" && (
              <FamilyGuardianStep
                control={control}
                register={register}
                errors={errors}
              />
            )}
            {activeStep === "medical" && (
              <MedicalInformationStep
                control={control}
                register={register}
                errors={errors}
              />
            )}
            {activeStep === "care" && (
              <CarePlanningStep
                control={control}
                register={register}
                errors={errors}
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
              {activeIndex === 0 ? (
                <DialogClose
                  render={<Button type="button" variant="admin-outline" />}
                >
                  Cancel
                </DialogClose>
              ) : (
                <Button
                  type="button"
                  variant="admin-outline"
                  onClick={handleBack}
                >
                  Back
                </Button>
              )}
              <Button
                type="button"
                variant="admin-outline"
                onClick={handleSaveDraft}
              >
                Save Draft
              </Button>
              {isLastStep ? (
                <Button type="submit" variant="admin" disabled={isSubmitting}>
                  Create Client
                </Button>
              ) : (
                <Button type="button" variant="admin" onClick={handleNext}>
                  Next
                </Button>
              )}
            </>
          }
        />
      </form>
    </Modal>
  );
}
