"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Info, UserRound } from "lucide-react";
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
import type { ClientDirectoryRow, ClientDirectoryStatus } from "../../data";
import {
  clientDirectoryRowToFormValues,
  clientFormSchema,
  createEmptyClientFormValues,
  type ClientFormValues,
} from "../../formSchema";
import StepIcon, { type StepIconName } from "../form/StepIcon";
import BasicInfoStep from "../form/steps/BasicInfoStep";
import CarePlanningStep from "../form/steps/CarePlanningStep";
import MedicalInformationStep from "../form/steps/MedicalInformationStep";
import ResidenceAssignmentStep from "../form/steps/ResidenceAssignmentStep";
import DailyLogsSummary from "./DailyLogsSummary";
import FamilyGuardianSection from "./FamilyGuardianSection";
import RecordCompletionCard from "./RecordCompletionCard";

export interface ClientDetailModalProps {
  client: ClientDirectoryRow | null;
  onOpenChange: (open: boolean) => void;
  onSave: (values: ClientFormValues, original: ClientDirectoryRow) => void;
}

type SectionId = "basic" | "residence" | "family" | "medical" | "care" | "logs";

const SECTIONS: {
  id: SectionId;
  label: string;
  description: string;
  icon: StepIconName;
}[] = [
  {
    id: "basic",
    label: "Basic Information",
    description: "Personal details",
    icon: "basic",
  },
  {
    id: "residence",
    label: "Residence Assignment",
    description: "Assignment details",
    icon: "residence",
  },
  {
    id: "family",
    label: "Family / Guardian",
    description: "Family / contact",
    icon: "family",
  },
  {
    id: "medical",
    label: "Medical Information",
    description: "Health information",
    icon: "medical",
  },
  {
    id: "care",
    label: "Care Planning",
    description: "Goals & progress",
    icon: "care",
  },
  {
    id: "logs",
    label: "Daily Logs",
    description: "Activity summary",
    icon: "logs",
  },
];

const STATUS_VARIANT: Record<
  ClientDirectoryStatus,
  "success" | "warning" | "info" | "neutral"
> = {
  Active: "success",
  "On Leave": "warning",
  Pending: "info",
  Inactive: "neutral",
};

export default function ClientDetailModal({
  client,
  onOpenChange,
  onSave,
}: ClientDetailModalProps) {
  const open = client !== null;
  const [activeSection, setActiveSection] = useState<SectionId>("basic");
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
  } = useForm<ClientFormValues>({
    resolver: zodResolver(clientFormSchema),
    defaultValues: client
      ? clientDirectoryRowToFormValues(client)
      : createEmptyClientFormValues(),
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open && client) {
      setActiveSection("basic");
      reset(clientDirectoryRowToFormValues(client));
    }
  }

  const values = watch();

  const completedCount = useMemo(
    () =>
      [
        Boolean(values.fullName && values.dob),
        Boolean(values.currentResidence && values.admissionDate),
        Boolean(values.guardianName),
        Boolean(
          values.allergies.length ||
          values.diagnoses.length ||
          values.doctorName,
        ),
        Boolean(values.servicePlan || values.goals.length),
      ].filter(Boolean).length,
    [values],
  );

  const goToSection = (sectionId: string) => {
    setActiveSection(sectionId as SectionId);
    sectionRefs.current[sectionId as SectionId]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const saveClient = (formValues: ClientFormValues) => {
    if (!client) return;
    onSave(formValues, client);
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    saveClient({ ...getValues(), status: "Pending" });
  };

  if (!client) return null;

  const activeIndex = SECTIONS.findIndex(
    (section) => section.id === activeSection,
  );

  const sections: ModalStep[] = SECTIONS.map((section, index) => {
    const completed = section.id !== "logs" && index < completedCount;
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
        onSubmit={handleSubmit(saveClient)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader
          icon={<UserRound />}
          iconClassName="bg-[#B4805A] text-white"
          title="Client Details"
          badge={
            <Tags variant={STATUS_VARIANT[client.status] ?? "neutral"}>
              {client.status.toUpperCase()}
            </Tags>
          }
          description={`${client.name} · ID #${client.clientCode} · ${client.residence} · Care ${client.careLevel}`}
          statusBar={
            <div className="flex items-start gap-2  bg-muted/50 px-3.5 py-[11px] border-b border-[#E4E8ED]">
              <Info
                size={14}
                className="mt-0.5 shrink-0 text-muted-foreground"
              />
              <span className="font-outfit text-[12px] text-muted-foreground">
                Viewing the complete client record. Form fields are editable;
                the Daily Logs summary below is read-only.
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
              totalSections={5}
            />
          </ModalBodyNav>

          <ModalBodyContent className="bg-card">
            <div
              ref={(el) => void (sectionRefs.current.basic = el)}
              className="flex flex-col gap-5"
            >
              <BasicInfoStep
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
              ref={(el) => void (sectionRefs.current.family = el)}
              className="flex flex-col gap-5 border-t border-border pt-6"
            >
              <FamilyGuardianSection
                control={control}
                register={register}
                errors={errors}
              />
            </div>

            <div
              ref={(el) => void (sectionRefs.current.medical = el)}
              className="flex flex-col gap-5 border-t border-border pt-6"
            >
              <MedicalInformationStep
                control={control}
                register={register}
                errors={errors}
              />
            </div>

            <div
              ref={(el) => void (sectionRefs.current.care = el)}
              className="flex flex-col gap-5 border-t border-border pt-6"
            >
              <CarePlanningStep
                control={control}
                register={register}
                errors={errors}
              />
            </div>

            <div ref={(el) => void (sectionRefs.current.logs = el)}>
              <DailyLogsSummary />
            </div>
          </ModalBodyContent>
        </ModalBody>

        <ModalFooter
          left={
            <span className="font-outfit text-[12px] text-muted-foreground">
              Step {completedCount} of 5 completed · Last updated recently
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
                onClick={handleSaveDraft}
              >
                Save Draft
              </Button>
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                Save & Close
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
