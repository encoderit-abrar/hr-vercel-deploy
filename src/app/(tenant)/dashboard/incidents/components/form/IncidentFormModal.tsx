"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, ClipboardList, MapPin, Save, ShieldAlert, Upload } from "lucide-react";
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
import type { IncidentEntry } from "../../data";
import { incidentFormSchema, type IncidentFormValues } from "../../incidentFormSchema";
import EvidenceSubmissionStep from "./steps/EvidenceSubmissionStep";
import IncidentDetailsStep from "./steps/IncidentDetailsStep";
import InvestigationStep from "./steps/InvestigationStep";
import LocationPeopleStep from "./steps/LocationPeopleStep";
import FormProgressCard from "./FormProgressCard";
import IncidentPreviewCard, { IncidentPreviewSnapshot } from "./IncidentPreviewCard";
import IncidentStatusBar from "./IncidentStatusBar";
import IncidentStatusChecklist from "./IncidentStatusChecklist";

export interface IncidentFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  defaultValues: IncidentFormValues;
  editingIncident?: IncidentEntry;
  onSave: (values: IncidentFormValues, existing?: IncidentEntry) => void;
}

const STEP_ORDER = ["incidentDetails", "locationPeople", "investigation", "evidenceSubmission"] as const;
type StepId = (typeof STEP_ORDER)[number];

const STEP_FIELDS: Record<StepId, (keyof IncidentFormValues)[]> = {
  incidentDetails: ["category", "title", "date", "time", "severity", "description"],
  locationPeople: ["residence", "reportedByStaffId"],
  investigation: [],
  evidenceSubmission: [],
};

const STEPS: { id: StepId; label: string; description: string; icon: typeof ClipboardList }[] = [
  { id: "incidentDetails", label: "Incident Details", description: "What happened & how serious", icon: ClipboardList },
  { id: "locationPeople", label: "Location & People", description: "Residence, client & staff", icon: MapPin },
  { id: "investigation", label: "Investigation", description: "Findings & corrective action", icon: ShieldAlert },
  { id: "evidenceSubmission", label: "Evidence & Submission", description: "Attachments & notifications", icon: Upload },
];

const STEP_TIPS: Record<StepId, string> = {
  incidentDetails: "Reports auto-save as draft. Critical incidents notify the on-call supervisor instantly.",
  locationPeople: "CFS status and CIP details are optional but speed up compliance notification.",
  investigation: "Investigation Status here matches the Status column on the incident list.",
  evidenceSubmission: "Attach evidence and confirm who has been notified before submitting.",
};

function isFieldFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

export default function IncidentFormModal({
  open,
  onOpenChange,
  mode,
  defaultValues,
  editingIncident,
  onSave,
}: IncidentFormModalProps) {
  const [activeStep, setActiveStep] = useState<StepId>("incidentDetails");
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
  } = useForm<IncidentFormValues>({
    resolver: zodResolver(incidentFormSchema),
    defaultValues,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setActiveStep("incidentDetails");
      reset(defaultValues);
    }
  }

  const values = watch();
  const activeIndex = STEP_ORDER.indexOf(activeStep);
  const isLastStep = activeStep === "evidenceSubmission";

  const isStepComplete = (stepId: StepId) => {
    const fields = STEP_FIELDS[stepId];
    return fields.length > 0 && fields.every((field) => isFieldFilled(values[field]));
  };
  const completedCount = STEP_ORDER.filter(isStepComplete).length;

  const steps: ModalStep[] = STEPS.map((step) => ({
    id: step.id,
    label: step.label,
    description: step.description,
    completed: isStepComplete(step.id),
    icon: <step.icon size={15} />,
  }));

  const submitIncident = (formValues: IncidentFormValues) => {
    onSave(formValues, editingIncident);
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    onSave(getValues(), editingIncident);
    onOpenChange(false);
  };

  const goToStep = (stepId: string) => setActiveStep(stepId as StepId);

  const handleNext = async () => {
    const valid = await trigger(STEP_FIELDS[activeStep]);
    if (!valid) return;
    if (activeIndex < STEP_ORDER.length - 1) setActiveStep(STEP_ORDER[activeIndex + 1]);
  };

  const stepProps = { control, register, errors, setValue };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form onSubmit={handleSubmit(submitIncident)} className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<ShieldAlert />}
          iconClassName="bg-critical text-white"
          title={mode === "create" ? "Add New Incident" : "Edit Incident"}
          description="Create an incident report for safety, compliance and supervisor review."
          badge={
            <Tags variant="neutral" size="sm" shape="pill">
              {editingIncident ? editingIncident.incidentId : "DRAFT"}
            </Tags>
          }
          statusBar={<IncidentStatusBar severity={values.severity} />}
        />

        <ModalBody unstyled className="min-h-0 flex-1">
          <ModalBodyNav width="w-full lg:w-[240px]" className="gap-4">
            <ModalStepNav steps={steps} value={activeStep} onValueChange={goToStep} density="rich" />
            <FormProgressCard
              stepNumber={activeIndex + 1}
              totalSteps={STEP_ORDER.length}
              tip={STEP_TIPS[activeStep]}
            />
          </ModalBodyNav>

          <ModalBodyContent className="bg-card">
            {activeStep === "incidentDetails" && <IncidentDetailsStep {...stepProps} />}
            {activeStep === "locationPeople" && <LocationPeopleStep {...stepProps} />}
            {activeStep === "investigation" && <InvestigationStep {...stepProps} />}
            {activeStep === "evidenceSubmission" && <EvidenceSubmissionStep {...stepProps} />}
          </ModalBodyContent>

          <ModalBodySidePanel>
            <IncidentPreviewCard />
            <IncidentPreviewSnapshot values={values} />
            <IncidentStatusChecklist
              steps={STEPS.map((step, index) => ({
                id: step.id,
                label: step.label,
                done: index < activeIndex,
              }))}
            />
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
                <Save size={15} />
                Save Draft
              </Button>
              {isLastStep ? (
                <Button type="submit" variant="admin" disabled={isSubmitting}>
                  <ShieldAlert size={15} />
                  Submit Incident
                </Button>
              ) : (
                <Button type="button" variant="admin" onClick={handleNext}>
                  <ArrowRight size={15} />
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
