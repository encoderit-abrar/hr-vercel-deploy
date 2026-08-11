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
import {
  createEmptyStaffFormValues,
  staffFormSchema,
  type StaffFormValues,
} from "../../formSchema";
import CompletionCard from "./CompletionCard";
import StaffModalIcon from "./StaffModalIcon";
import StepIcon, { type StepIconName } from "./StepIcon";
import AccountSetupStep from "./steps/AccountSetupStep";
import ComplianceExpiryStep from "./steps/ComplianceExpiryStep";
import EmergencyContactStep from "./steps/EmergencyContactStep";
import EmploymentInfoStep from "./steps/EmploymentInfoStep";
import PersonalInfoStep from "./steps/PersonalInfoStep";
import ResidenceAssignmentStep from "./steps/ResidenceAssignmentStep";

export interface StaffFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateStaff: (values: StaffFormValues) => void;
}

const STEP_ORDER = [
  "personal",
  "emergency",
  "employment",
  "residence",
  "compliance",
  "account",
] as const;
type StepId = (typeof STEP_ORDER)[number];

const STEP_FIELDS: Record<StepId, (keyof StaffFormValues)[]> = {
  personal: ["firstName", "lastName", "email"],
  emergency: ["emergencyContactName", "emergencyContactPhone"],
  employment: ["role", "employmentType", "hireDate", "status", "paymentDuration"],
  residence: ["assignedResidences"],
  compliance: [],
  account: [],
};

const STEPS: { id: StepId; label: string; description: string; icon: StepIconName }[] = [
  { id: "personal", label: "Personal Information", description: "Core identity details", icon: "personal" },
  { id: "emergency", label: "Emergency Contact", description: "Who to contact in an emergency", icon: "emergency" },
  { id: "employment", label: "Employment Information", description: "Role & compensation", icon: "employment" },
  { id: "residence", label: "Residence Assignment", description: "Assigned residences", icon: "residence" },
  { id: "compliance", label: "Compliance & Expiry Tracking", description: "Documents & certifications", icon: "compliance" },
  { id: "account", label: "Account Setup", description: "Invitation & access", icon: "account" },
];

function isFieldFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

export default function StaffFormModal({
  open,
  onOpenChange,
  onCreateStaff,
}: StaffFormModalProps) {
  const [activeStep, setActiveStep] = useState<StepId>("personal");
  const [wasOpen, setWasOpen] = useState(open);

  const {
    control,
    register,
    handleSubmit,
    getValues,
    reset,
    watch,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<StaffFormValues>({
    resolver: zodResolver(staffFormSchema),
    defaultValues: createEmptyStaffFormValues(),
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setActiveStep("personal");
      reset(createEmptyStaffFormValues());
    }
  }

  const values = watch();

  const isStepComplete = (stepId: StepId) => {
    const fields = STEP_FIELDS[stepId];
    return fields.length > 0 && fields.every((field) => isFieldFilled(values[field]));
  };
  const completedCount = STEP_ORDER.filter(isStepComplete).length;
  const activeIndex = STEP_ORDER.indexOf(activeStep);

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

  const submitStaff = (formValues: StaffFormValues) => {
    onCreateStaff(formValues);
    onOpenChange(false);
  };

  const handleSaveStaff = () => {
    submitStaff(getValues());
  };

  const goToStep = (stepId: string) => setActiveStep(stepId as StepId);

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form
        onSubmit={handleSubmit(submitStaff)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader
          icon={<StaffModalIcon />}
          iconClassName="!size-9 sm:!size-11 !rounded-[10px] sm:!rounded-[12px] !bg-transparent !p-0 [&_svg]:!size-full"
          title="Add New Staff"
          description="Create a staff profile, assign residences, and track compliance documents."
          statusBar={
            <div className="flex items-start gap-2 bg-muted/50 px-3.5 py-[11px] border-b border-[#E4E8ED]">
              <Info size={14} className="mt-0.5 shrink-0 text-muted-foreground" />
              <span className="font-outfit text-[12px] text-muted-foreground">
                <span className="font-semibold text-destructive">*</span>{" "}
                Required fields · Staff records feed scheduling, payroll,
                compliance tracking, and residence assignments.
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
            {activeStep === "personal" && (
              <PersonalInfoStep control={control} register={register} errors={errors} />
            )}
            {activeStep === "emergency" && (
              <EmergencyContactStep control={control} register={register} errors={errors} />
            )}
            {activeStep === "employment" && (
              <EmploymentInfoStep control={control} register={register} errors={errors} />
            )}
            {activeStep === "residence" && (
              <ResidenceAssignmentStep control={control} register={register} errors={errors} />
            )}
            {activeStep === "compliance" && (
              <ComplianceExpiryStep control={control} register={register} errors={errors} />
            )}
            {activeStep === "account" && (
              <AccountSetupStep control={control} register={register} errors={errors} />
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
              <Button type="button" variant="admin-outline" onClick={handleSaveStaff}>
                Save Staff
              </Button>
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                Save & Send Invite
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
