"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, ClipboardList, FileUp, GraduationCap, ListChecks, Save, Users } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { TrainingCourse } from "../../data";
import {
  formValuesToTrainingCourse,
  trainingFormSchema,
  type TrainingFormValues,
} from "../../trainingFormSchema";
import AssignmentRulesStep from "./steps/AssignmentRulesStep";
import ContentUploadStep from "./steps/ContentUploadStep";
import QuizSetupStep from "./steps/QuizSetupStep";
import ReviewPublishStep from "./steps/ReviewPublishStep";
import TrainingInformationStep from "./steps/TrainingInformationStep";
import FormProgressCard from "./FormProgressCard";
import SetupProgressChecklist from "./SetupProgressChecklist";
import TrainingPreviewCard from "./TrainingPreviewCard";

export interface TrainingFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  defaultValues: TrainingFormValues;
  editingCourse?: TrainingCourse;
  onSave: (course: TrainingCourse) => void;
}

const STEP_ORDER = ["trainingInformation", "contentUpload", "quizSetup", "assignmentRules", "reviewPublish"] as const;
type StepId = (typeof STEP_ORDER)[number];

const STEP_FIELDS: Record<StepId, (keyof TrainingFormValues)[]> = {
  trainingInformation: ["title", "category", "type", "expiryPeriod"],
  contentUpload: [],
  quizSetup: [],
  assignmentRules: ["assignTo", "dueDate"],
  reviewPublish: [],
};

const STEPS: { id: StepId; label: string; description: string; icon: typeof ClipboardList }[] = [
  { id: "trainingInformation", label: "Training Information", description: "Basic details", icon: ClipboardList },
  { id: "contentUpload", label: "Content Upload", description: "Materials added", icon: FileUp },
  { id: "quizSetup", label: "Quiz Setup", description: "Assessment built", icon: ListChecks },
  { id: "assignmentRules", label: "Assignment Rules", description: "Staff assigned", icon: Users },
  { id: "reviewPublish", label: "Review & Publish", description: "Ready to launch", icon: GraduationCap },
];

const STEP_TIPS: Record<StepId, string> = {
  trainingInformation: "Training modules auto-save as draft. Publish when every section is complete.",
  contentUpload: "Videos, documents and materials build the module list shown on the Content tab.",
  quizSetup: "Attempts and passing score apply to every staff member assigned this training.",
  assignmentRules: "Estimated reach updates live as you change who this training is assigned to.",
  reviewPublish: "Confirm and publish to staff.",
};

function isFieldFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

export default function TrainingFormModal({
  open,
  onOpenChange,
  mode,
  defaultValues,
  editingCourse,
  onSave,
}: TrainingFormModalProps) {
  const [activeStep, setActiveStep] = useState<StepId>("trainingInformation");
  const [wasOpen, setWasOpen] = useState(open);

  const {
    control,
    register,
    handleSubmit,
    getValues,
    reset,
    watch,
    trigger,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<TrainingFormValues>({
    resolver: zodResolver(trainingFormSchema),
    defaultValues,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setActiveStep("trainingInformation");
      reset(defaultValues);
    }
  }

  const values = watch();
  const activeIndex = STEP_ORDER.indexOf(activeStep);
  const isLastStep = activeStep === "reviewPublish";

  const isStepComplete = (stepId: StepId) => {
    const fields = STEP_FIELDS[stepId];
    return fields.length > 0 && fields.every((field) => isFieldFilled(values[field]));
  };

  const steps: ModalStep[] = STEPS.map((step) => ({
    id: step.id,
    label: step.label,
    description: step.description,
    completed: isStepComplete(step.id),
    icon: <step.icon size={15} />,
  }));

  const persist = (formValues: TrainingFormValues, status: "Draft" | "Active") => {
    const course = formValuesToTrainingCourse(formValues, status, editingCourse);
    onSave(course);
    onOpenChange(false);
  };

  const publishTraining = (formValues: TrainingFormValues) => persist(formValues, "Active");
  const handleSaveDraft = () => persist(getValues(), "Draft");

  const goToStep = (stepId: string) => setActiveStep(stepId as StepId);

  const handleNext = async () => {
    const valid = await trigger(STEP_FIELDS[activeStep]);
    if (!valid) return;
    if (activeIndex < STEP_ORDER.length - 1) setActiveStep(STEP_ORDER[activeIndex + 1]);
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form onSubmit={handleSubmit(publishTraining)} className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<GraduationCap />}
          iconClassName="bg-secondary text-white"
          title={mode === "create" ? "Create New Training" : "Edit Training"}
          description="Build training content, add materials, configure quiz and assign to staff."
        />

        <ModalBody unstyled className="min-h-0 flex-1">
          <ModalBodyNav width="w-full lg:w-[240px]" className="gap-4">
            <ModalStepNav steps={steps} value={activeStep} onValueChange={goToStep} density="rich" />
            <FormProgressCard stepNumber={activeIndex + 1} totalSteps={STEP_ORDER.length} tip={STEP_TIPS[activeStep]} />
          </ModalBodyNav>

          <ModalBodyContent className="bg-card">
            {activeStep === "trainingInformation" && <TrainingInformationStep control={control} register={register} errors={errors} />}
            {activeStep === "contentUpload" && <ContentUploadStep control={control} />}
            {activeStep === "quizSetup" && <QuizSetupStep control={control} />}
            {activeStep === "assignmentRules" && <AssignmentRulesStep control={control} register={register} errors={errors} />}
            {activeStep === "reviewPublish" && <ReviewPublishStep control={control} register={register} errors={errors} />}
          </ModalBodyContent>

          <ModalBodySidePanel>
            <TrainingPreviewCard values={values} code={editingCourse?.code ?? "TRN-2026-0141"} />
            <SetupProgressChecklist
              steps={STEPS.map((step, index) => ({
                id: step.id,
                label: step.description,
                done: index < activeIndex,
              }))}
            />
          </ModalBodySidePanel>
        </ModalBody>

        <ModalFooter
          left={
            <span className="font-outfit text-[12px] text-muted-foreground">* Required fields · Autosaved 2 min ago</span>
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
                  <GraduationCap size={15} />
                  Publish Training
                </Button>
              ) : (
                <Button type="button" variant="admin" onClick={handleNext}>
                  <ArrowRight size={15} />
                  Next Step
                </Button>
              )}
            </>
          }
        />
      </form>
    </Modal>
  );
}
