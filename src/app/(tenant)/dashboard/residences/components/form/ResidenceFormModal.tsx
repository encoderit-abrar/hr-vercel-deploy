"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Building2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { ModalBody, ModalBodyContent, ModalBodyNav, ModalBodySidePanel } from "@/components/shared/modal/ModalBody";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Modal from "@/components/shared/modal/Modal";
import ModalStepNav, { type ModalStep } from "@/components/shared/modal/ModalStepNav";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { ResidenceSummary } from "../../data";
import {
  createEmptyResidenceFormValues,
  formValuesToResidenceSummary,
  residenceFormSchema,
  residenceToFormValues,
  type ResidenceFormValues,
} from "../../formSchema";
import FormProgressCard from "./FormProgressCard";
import ResidencePreviewCard, { ResidencePreviewSnapshot } from "./ResidencePreviewCard";
import { AlmostThereCard, SetupProgressCard } from "./SidebarProgressCards";
import AddressStep from "./steps/AddressStep";
import BasicInfoStep from "./steps/BasicInfoStep";
import CapacityStep from "./steps/CapacityStep";
import ManagementStep from "./steps/ManagementStep";
import ReviewStep from "./steps/ReviewStep";

export interface ResidenceFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  residence?: ResidenceSummary;
  onSubmitResidence: (residence: ResidenceSummary, mode: "create" | "edit") => void;
}

const STEP_ORDER = ["basic", "address", "capacity", "management", "review"] as const;
type StepId = (typeof STEP_ORDER)[number];

const STEP_FIELDS: Record<StepId, (keyof ResidenceFormValues)[]> = {
  basic: ["name", "email", "type", "lifecycleStatus"],
  address: ["streetAddress", "city", "state", "postalCode", "country"],
  capacity: ["totalBeds"],
  management: ["primaryManager"],
  review: [],
};

const STEPS: Omit<ModalStep, "completed">[] = [
  { id: "basic", label: "Basic Information", description: "Name, type & status", icon: "1" },
  { id: "address", label: "Address & Location", description: "Address & GPS geofence", icon: "2" },
  { id: "capacity", label: "Capacity & Operations", description: "Beds & operating hours", icon: "3" },
  { id: "management", label: "Management & Staff", description: "Managers & care team", icon: "4" },
  { id: "review", label: "Review & Create", description: "Confirm and register", icon: "5" },
];

const CHECKLIST_LABELS: Record<Exclude<StepId, "review">, string> = {
  basic: "Basic information",
  address: "Address & location",
  capacity: "Capacity & operations",
  management: "Management & staff",
};

const STEP_TIPS: Record<StepId, string> = {
  basic:
    "Residences created as Pending stay hidden from staff until an admin activates them.",
  address:
    "Accurate GPS coordinates enable staff geofenced clock-in and location verification.",
  capacity: "Occupied beds are calculated automatically from active client assignments.",
  management: "The Primary Manager receives all escalations and compliance alerts for this residence.",
  review: "Once created, the residence appears in the directory and can accept client assignments.",
};

export default function ResidenceFormModal({
  open,
  onOpenChange,
  mode,
  residence,
  onSubmitResidence,
}: ResidenceFormModalProps) {
  const [activeStep, setActiveStep] = useState<StepId>("basic");

  const {
    control,
    register,
    handleSubmit,
    getValues,
    reset,
    watch,
    trigger,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ResidenceFormValues>({
    resolver: zodResolver(residenceFormSchema),
    defaultValues: createEmptyResidenceFormValues(),
  });

  useEffect(() => {
    if (!open) return;
    setActiveStep("basic");
    reset(
      mode === "edit" && residence
        ? residenceToFormValues(residence)
        : createEmptyResidenceFormValues(),
    );
  }, [open, mode, residence, reset]);

  const values = watch();
  const activeIndex = STEP_ORDER.indexOf(activeStep);
  const isLastStep = activeStep === "review";

  const checklistSteps = STEP_ORDER.filter((id) => id !== "review").map(
    (id, index) => ({
      id,
      label: CHECKLIST_LABELS[id as Exclude<StepId, "review">],
      done: index < activeIndex,
    }),
  );

  const steps: ModalStep[] = STEPS.map((step, index) => ({
    ...step,
    completed: index < activeIndex,
  }));

  const submitResidence = (formValues: ResidenceFormValues) => {
    onSubmitResidence(
      formValuesToResidenceSummary(formValues, mode === "edit" ? residence : undefined),
      mode,
    );
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    submitResidence({ ...getValues(), lifecycleStatus: "Pending" });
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
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form
        onSubmit={handleSubmit(submitResidence)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader
          icon={<Building2 />}
          title={mode === "create" ? "Add New Residence" : "Edit Residence"}
          description="Register a new residence, set its address, capacity and leadership."
          badge={
            mode === "edit" && residence ? (
              <span className="rounded-full bg-muted px-2.5 py-1 font-outfit text-[11px] font-medium text-muted-foreground">
                Residence Setup · #{residence.id.replace(/^res-/, "RES-").toUpperCase()}
              </span>
            ) : undefined
          }
        />

        <ModalBody unstyled className="min-h-0 flex-1">
          <ModalBodyNav width="w-full lg:w-[240px]" className="gap-4">
            <ModalStepNav
              steps={steps}
              value={activeStep}
              onValueChange={goToStep}
              density="rich"
            />
            <FormProgressCard
              stepNumber={activeIndex + 1}
              totalSteps={STEP_ORDER.length}
              tip={STEP_TIPS[activeStep]}
            />
          </ModalBodyNav>

          <ModalBodyContent>
            {activeStep === "basic" && (
              <BasicInfoStep control={control} register={register} errors={errors} />
            )}
            {activeStep === "address" && (
              <AddressStep control={control} register={register} errors={errors} />
            )}
            {activeStep === "capacity" && (
              <CapacityStep
                control={control}
                register={register}
                errors={errors}
                watch={watch}
              />
            )}
            {activeStep === "management" && (
              <ManagementStep control={control} register={register} errors={errors} />
            )}
            {activeStep === "review" && (
              <ReviewStep values={values} onEditStep={goToStep} />
            )}
          </ModalBodyContent>

          <ModalBodySidePanel>
            <ResidencePreviewCard />
            <ResidencePreviewSnapshot values={values} />
            <SetupProgressCard steps={checklistSteps} />
            <AlmostThereCard
              heading="Almost there"
              description="Complete all 5 steps to register the residence into the directory."
            />
          </ModalBodySidePanel>
        </ModalBody>

        <ModalFooter
          left={`Step ${activeIndex + 1} of ${STEP_ORDER.length}`}
          right={
            <>
              {activeIndex === 0 ? (
                <DialogClose render={<Button type="button" variant="admin-outline" />}>
                  Cancel
                </DialogClose>
              ) : (
                <Button type="button" variant="admin-outline" onClick={handleBack}>
                  Back
                </Button>
              )}
              <Button type="button" variant="admin-outline" onClick={handleSaveDraft}>
                Save as Draft
              </Button>
              {isLastStep ? (
                <Button type="submit" variant="admin" disabled={isSubmitting}>
                  {mode === "create" ? "Create Residence" : "Save Changes"}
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
