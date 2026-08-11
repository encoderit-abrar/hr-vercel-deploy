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
import type { DailyLogEntry, LogStatus } from "../../data";
import {
  dailyLogEntryToFormValues,
  logEntryFormSchema,
  type LogEntryFormValues,
} from "../../logEntryFormSchema";
import StepIcon, { type StepIconName } from "../form/StepIcon";
import CareDetailsStep from "../form/steps/CareDetailsStep";
import ContextStep from "../form/steps/ContextStep";
import NotesChecklistStep from "../form/steps/NotesChecklistStep";
import RecordCompletionCard from "./RecordCompletionCard";

export interface DailyLogDetailModalProps {
  entry: DailyLogEntry | null;
  onOpenChange: (open: boolean) => void;
  onSave: (values: LogEntryFormValues, original: DailyLogEntry) => void;
}

type SectionId = "context" | "careDetails" | "notesChecklist";

const SECTIONS: { id: SectionId; label: string; description: string; icon: StepIconName }[] = [
  { id: "context", label: "Context", description: "Step 1 · Residence, client & staff", icon: "context" },
  { id: "careDetails", label: "Care Details", description: "Step 2 · Condition and activities", icon: "careDetails" },
  { id: "notesChecklist", label: "Notes & Checklist", description: "Step 3 · Observations and completion", icon: "checklist" },
];

const SECTION_REQUIRED_FIELDS: Record<SectionId, (keyof LogEntryFormValues)[]> = {
  context: ["residence", "client", "staff"],
  careDetails: ["mood", "activities"],
  notesChecklist: ["behaviorNotes"],
};

const STATUS_VARIANT: Record<LogStatus, "success" | "info" | "danger"> = {
  Submitted: "success",
  Draft: "info",
  Flagged: "danger",
};

function isFieldFilled(value: unknown): boolean {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

export default function DailyLogDetailModal({
  entry,
  onOpenChange,
  onSave,
}: DailyLogDetailModalProps) {
  const open = entry !== null;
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
    defaultValues: entry ? dailyLogEntryToFormValues(entry) : undefined,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open && entry) {
      setActiveSection("context");
      reset(dailyLogEntryToFormValues(entry));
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

  const saveEntry = (formValues: LogEntryFormValues) => {
    if (!entry) return;
    onSave({ ...formValues, submissionStatus: "Submitted" }, entry);
    onOpenChange(false);
  };

  const handleSaveDraft = () => {
    if (!entry) return;
    onSave({ ...getValues(), submissionStatus: "Draft" }, entry);
    onOpenChange(false);
  };

  if (!entry) return null;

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
        onSubmit={handleSubmit(saveEntry)}
        className="flex min-h-0 flex-1 flex-col"
      >
        <ModalHeader
          icon={<StepIcon name="context" tone="active" />}
          iconClassName="!size-9 sm:!size-11 !rounded-[10px] sm:!rounded-[12px] !bg-transparent !p-0 [&_svg]:!size-full"
          title="Daily Log Details"
          badge={
            <Tags variant={STATUS_VARIANT[entry.status]}>{entry.status.toUpperCase()}</Tags>
          }
          description={`${entry.residentName} · ${entry.residence} · Submitted by ${entry.submittedByName}`}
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
              ref={(el) => void (sectionRefs.current.careDetails = el)}
              className="flex flex-col gap-5 border-t border-border pt-6"
            >
              <CareDetailsStep {...props} />
            </div>

            <div
              ref={(el) => void (sectionRefs.current.notesChecklist = el)}
              className="flex flex-col gap-5 border-t border-border pt-6"
            >
              <NotesChecklistStep {...props} />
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
              <Button type="button" variant="admin-outline" onClick={handleSaveDraft}>
                Save Draft
              </Button>
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                Submit Log
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
