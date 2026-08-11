"use client";

import { zodResolver } from "@hookform/resolvers/zod";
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
import type { HandoverAlert, HandoverStatus } from "../../data";
import {
  handoverAlertToFormValues,
  logEntryFormSchema,
  type LogEntryFormValues,
} from "../../logEntryFormSchema";
import StepIcon, { type StepIconName } from "../form/StepIcon";
import ContextStep from "../form/steps/ContextStep";
import FollowUpStep from "../form/steps/FollowUpStep";
import ImportantNotesStep from "../form/steps/ImportantNotesStep";
import RecordCompletionCard from "./RecordCompletionCard";

export interface ShiftHandoverDetailModalProps {
  handover: HandoverAlert | null;
  onOpenChange: (open: boolean) => void;
  onSave: (values: LogEntryFormValues, original: HandoverAlert, acknowledge?: boolean) => void;
}

type SectionId = "context" | "importantNotes" | "followUp";

const SECTIONS: { id: SectionId; label: string; description: string; icon: StepIconName }[] = [
  { id: "context", label: "Context", description: "Step 1 · Residence & responsible staff", icon: "context" },
  { id: "importantNotes", label: "Important Notes", description: "Step 2 · Critical shift info", icon: "importantNotes" },
  { id: "followUp", label: "Follow-up", description: "Step 3 · Tasks and required actions", icon: "checklist" },
];

const SECTION_REQUIRED_FIELDS: Record<SectionId, (keyof LogEntryFormValues)[]> = {
  context: ["residence", "fromStaff"],
  importantNotes: ["importantNotes"],
  followUp: [],
};

const STATUS_VARIANT: Record<HandoverStatus, "warning" | "success"> = {
  Pending: "warning",
  Acknowledged: "success",
};

function isFieldFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

export default function ShiftHandoverDetailModal({
  handover,
  onOpenChange,
  onSave,
}: ShiftHandoverDetailModalProps) {
  const open = handover !== null;
  const [activeSection, setActiveSection] = useState<SectionId>("context");
  const [wasOpen, setWasOpen] = useState(open);
  const sectionRefs = useRef<Partial<Record<SectionId, HTMLDivElement | null>>>({});

  const {
    control,
    register,
    handleSubmit,
    getValues,
    reset,
    watch,
    setValue,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<LogEntryFormValues>({
    resolver: zodResolver(logEntryFormSchema),
    defaultValues: handover ? handoverAlertToFormValues(handover) : undefined,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open && handover) {
      setActiveSection("context");
      reset(handoverAlertToFormValues(handover));
    }
  }

  const values = watch();

  const isSectionComplete = (sectionId: SectionId) => {
    const fields = SECTION_REQUIRED_FIELDS[sectionId];
    return fields.length > 0 && fields.every((field) => isFieldFilled(values[field]));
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

  const saveHandover = (formValues: LogEntryFormValues) => {
    if (!handover) return;
    onSave(formValues, handover);
    onOpenChange(false);
  };

  const handleAcknowledge = () => {
    if (!handover) return;
    onSave(getValues(), handover, true);
    onOpenChange(false);
  };

  if (!handover) return null;

  const activeIndex = SECTIONS.findIndex((section) => section.id === activeSection);

  const sections: ModalStep[] = SECTIONS.map((section, index) => {
    const completed = isSectionComplete(section.id);
    return {
      ...section,
      completed,
      icon: (
        <StepIcon
          name={section.icon}
          tone={index === activeIndex ? "active" : completed ? "completed" : "default"}
        />
      ),
    };
  });

  const props = { control, register, errors, setValue };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="2xl" tall isDirty={isDirty}>
      <form
        onSubmit={handleSubmit(saveHandover)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader
          icon={<StepIcon name="context" tone="active" />}
          iconClassName="!size-9 sm:!size-11 !rounded-[10px] sm:!rounded-[12px] !bg-transparent !p-0 [&_svg]:!size-full"
          title="Shift Handover Details"
          badge={<Tags variant={STATUS_VARIANT[handover.status]}>{handover.status.toUpperCase()}</Tags>}
          description={`${handover.fromShift} → ${handover.toShift} · From ${handover.fromStaff}`}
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
            <RecordCompletionCard completedCount={completedCount} totalSections={SECTIONS.length} />
          </ModalBodyNav>

          <ModalBodyContent className="bg-card">
            <div
              ref={(el) => void (sectionRefs.current.context = el)}
              className="flex flex-col gap-5"
            >
              <ContextStep {...props} />
            </div>

            <div
              ref={(el) => void (sectionRefs.current.importantNotes = el)}
              className="flex flex-col gap-5 border-t border-border pt-6"
            >
              <ImportantNotesStep {...props} />
            </div>

            <div
              ref={(el) => void (sectionRefs.current.followUp = el)}
              className="flex flex-col gap-5 border-t border-border pt-6"
            >
              <FollowUpStep {...props} />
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
              <DialogClose render={<Button type="button" variant="admin-outline" />}>
                Cancel
              </DialogClose>
              <Button type="submit" variant="admin-outline" disabled={isSubmitting}>
                Save Changes
              </Button>
              {handover.status === "Pending" && (
                <Button type="button" variant="admin" onClick={handleAcknowledge}>
                  Acknowledge
                </Button>
              )}
            </>
          }
        />
      </form>
    </Modal>
  );
}
