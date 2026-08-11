"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Info } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import Tags from "@/components/shared/Tags";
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
import type { StaffDirectoryRow, StaffDutyStatus } from "../../data";
import {
  createEmptyStaffFormValues,
  staffDirectoryRowToFormValues,
  staffFormSchema,
  type StaffFormValues,
} from "../../formSchema";
import StaffModalIcon from "../form/StaffModalIcon";
import StepIcon, { type StepIconName } from "../form/StepIcon";
import AccountSetupStep from "../form/steps/AccountSetupStep";
import ComplianceExpiryStep from "../form/steps/ComplianceExpiryStep";
import EmergencyContactStep from "../form/steps/EmergencyContactStep";
import EmploymentInfoStep from "../form/steps/EmploymentInfoStep";
import PersonalInfoStep from "../form/steps/PersonalInfoStep";
import ResidenceAssignmentStep from "../form/steps/ResidenceAssignmentStep";
import RecordCompletionCard from "./RecordCompletionCard";

export interface StaffDetailModalProps {
  staff: StaffDirectoryRow | null;
  onOpenChange: (open: boolean) => void;
  onSave: (values: StaffFormValues, original: StaffDirectoryRow) => void;
}

type SectionId =
  | "personal"
  | "emergency"
  | "employment"
  | "residence"
  | "compliance"
  | "account";

const SECTIONS: {
  id: SectionId;
  label: string;
  description: string;
  icon: StepIconName;
}[] = [
  {
    id: "personal",
    label: "Personal Information",
    description: "Core identity details",
    icon: "personal",
  },
  {
    id: "emergency",
    label: "Emergency Contact",
    description: "Who to contact in an emergency",
    icon: "emergency",
  },
  {
    id: "employment",
    label: "Employment Information",
    description: "Role & compensation",
    icon: "employment",
  },
  {
    id: "residence",
    label: "Residence Assignment",
    description: "Assigned residences",
    icon: "residence",
  },
  {
    id: "compliance",
    label: "Compliance & Expiry Tracking",
    description: "Documents & certifications",
    icon: "compliance",
  },
  {
    id: "account",
    label: "Account Setup",
    description: "Invitation & access",
    icon: "account",
  },
];

const REQUIRED_SECTION_FIELDS: Record<SectionId, (keyof StaffFormValues)[]> = {
  personal: ["firstName", "lastName", "email"],
  emergency: ["emergencyContactName", "emergencyContactPhone"],
  employment: [
    "role",
    "employmentType",
    "hireDate",
    "status",
    "paymentDuration",
  ],
  residence: ["assignedResidences"],
  compliance: [],
  account: [],
};

const STATUS_VARIANT: Record<StaffDutyStatus, "success" | "warning"> = {
  Active: "success",
  "On Leave": "warning",
};

function isFieldFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

export default function StaffDetailModal({
  staff,
  onOpenChange,
  onSave,
}: StaffDetailModalProps) {
  const open = staff !== null;
  const [activeSection, setActiveSection] = useState<SectionId>("personal");
  const [wasOpen, setWasOpen] = useState(open);
  const sectionRefs = useRef<Partial<Record<SectionId, HTMLDivElement | null>>>(
    {},
  );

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
    defaultValues: staff
      ? staffDirectoryRowToFormValues(staff)
      : createEmptyStaffFormValues(),
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open && staff) {
      setActiveSection("personal");
      reset(staffDirectoryRowToFormValues(staff));
    }
  }

  const values = watch();

  const isSectionComplete = (sectionId: SectionId) => {
    const fields = REQUIRED_SECTION_FIELDS[sectionId];
    return (
      fields.length > 0 && fields.every((field) => isFieldFilled(values[field]))
    );
  };

  const completedCount = useMemo(
    () => SECTIONS.filter((section) => isSectionComplete(section.id)).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [values],
  );

  const goToSection = (sectionId: string) => {
    setActiveSection(sectionId as SectionId);
    sectionRefs.current[sectionId as SectionId]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const submitStaff = (formValues: StaffFormValues) => {
    if (!staff) return;
    onSave(formValues, staff);
    onOpenChange(false);
  };

  const handleSaveStaff = () => {
    if (!staff) return;
    onSave(getValues(), staff);
    onOpenChange(false);
  };

  if (!staff) return null;

  const activeIndex = SECTIONS.findIndex(
    (section) => section.id === activeSection,
  );

  const sections: ModalStep[] = SECTIONS.map((section, index) => {
    const completed = isSectionComplete(section.id);
    return {
      ...section,
      completed,
      icon: (
        <StepIcon
          name={section.icon}
          tone={
            index === activeIndex
              ? "active"
              : completed
                ? "completed"
                : "default"
          }
        />
      ),
    };
  });

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      size="2xl"
      tall
      isDirty={isDirty}
    >
      <form
        onSubmit={handleSubmit(submitStaff)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader
          icon={<StaffModalIcon />}
          iconClassName="!size-9 sm:!size-11 !rounded-[10px] sm:!rounded-[12px] !bg-transparent !p-0 [&_svg]:!size-full"
          title="Staff Details"
          badge={
            <Tags variant={STATUS_VARIANT[staff.dutyStatus] ?? "neutral"}>
              {staff.dutyStatus.toUpperCase()}
            </Tags>
          }
          description={`${staff.name} · ID #${staff.staffCode} · ${staff.role} · ${staff.primaryResidence}`}
          statusBar={
            <div className="flex items-start gap-2 bg-muted/50 px-3.5 py-[11px] border-b border-[#E4E8ED]">
              <Info
                size={14}
                className="mt-0.5 shrink-0 text-muted-foreground"
              />
              <span className="font-outfit text-[12px] text-muted-foreground">
                Viewing the complete staff record. Form fields are editable.
              </span>
            </div>
          }
        />

        <ModalBody unstyled className="min-h-0 flex-1">
          <ModalBodyNav width="w-full lg:w-[240px]" className="gap-4">
            <ModalStepNav
              steps={sections}
              value={activeSection}
              onValueChange={goToSection}
              density="rich"
              iconVariant="raw"
            />
            <RecordCompletionCard
              completedCount={completedCount}
              totalSections={SECTIONS.length}
            />
          </ModalBodyNav>

          <ModalBodyContent className="bg-card">
            <div
              ref={(el) => void (sectionRefs.current.personal = el)}
              className="flex flex-col gap-5"
            >
              <PersonalInfoStep
                control={control}
                register={register}
                errors={errors}
              />
            </div>

            <div
              ref={(el) => void (sectionRefs.current.emergency = el)}
              className="flex flex-col gap-5 border-t border-border pt-6"
            >
              <EmergencyContactStep
                control={control}
                register={register}
                errors={errors}
              />
            </div>

            <div
              ref={(el) => void (sectionRefs.current.employment = el)}
              className="flex flex-col gap-5 border-t border-border pt-6"
            >
              <EmploymentInfoStep
                control={control}
                register={register}
                errors={errors}
              />
            </div>

            <div
              ref={(el) => void (sectionRefs.current.residence = el)}
              className="flex flex-col gap-5 border-t border-border pt-6"
            >
              <ResidenceAssignmentStep
                control={control}
                register={register}
                errors={errors}
              />
            </div>

            <div
              ref={(el) => void (sectionRefs.current.compliance = el)}
              className="flex flex-col gap-5 border-t border-border pt-6"
            >
              <ComplianceExpiryStep
                control={control}
                register={register}
                errors={errors}
              />
            </div>

            <div
              ref={(el) => void (sectionRefs.current.account = el)}
              className="flex flex-col gap-5 border-t border-border pt-6"
            >
              <AccountSetupStep
                control={control}
                register={register}
                errors={errors}
              />
            </div>
          </ModalBodyContent>
        </ModalBody>

        <ModalFooter
          left={
            <span className="font-outfit text-[12px] text-muted-foreground">
              {completedCount} of {SECTIONS.length} sections complete
            </span>
          }
          right={
            <>
              <DialogClose
                render={<Button type="button" variant="admin-outline" />}
              >
                Cancel
              </DialogClose>
              <Button
                type="button"
                variant="admin-outline"
                onClick={handleSaveStaff}
              >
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
