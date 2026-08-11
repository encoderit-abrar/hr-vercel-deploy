"use client";

import { Check } from "lucide-react";
import { Controller, useWatch } from "react-hook-form";

import FileUploadField from "@/components/shared/form/FileUploadField";
import TextareaField from "@/components/shared/form/TextareaField";
import { cn } from "@/lib/utils";
import StepHeading from "../StepHeading";
import type { StepProps } from "./MedicationInformationStep";

function ChecklistRow({ label, done, trailing }: { label: string; done: boolean; trailing?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border py-2.5 last:border-b-0">
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-full",
            done ? "bg-success text-white" : "bg-muted text-muted-foreground",
          )}
        >
          <Check size={12} strokeWidth={3} />
        </span>
        <span className="font-outfit text-[13px] font-medium text-foreground">{label}</span>
      </div>
      {trailing && (
        <span className="font-outfit text-[12px] text-muted-foreground">{trailing}</span>
      )}
    </div>
  );
}

export default function DocumentationStep({ control, register }: StepProps) {
  const values = useWatch({ control });

  const medicationInfoDone = Boolean(
    values.residentName && values.residence && values.medication && values.dosage,
  );
  const administrationDone = Boolean(
    values.administrationStatus && values.actualTime && values.administeredByName,
  );
  const safetyDone = Boolean(
    values.safetyConfirmed &&
      values.identityVerified &&
      values.medicationVerified &&
      values.dosageVerified &&
      values.routeVerified &&
      values.timeVerified,
  );
  const evidenceCount = values.evidenceFiles?.length ?? 0;

  return (
    <>
      <StepHeading
        title="Documentation"
        description="Attach supporting evidence and any final notes."
      />

      <Controller
        name="evidenceFiles"
        control={control}
        render={({ field }) => (
          <FileUploadField
            label="Upload Supporting Evidence"
            accept="image/*,.pdf"
            multiple
            hint="Images & PDF documents · up to 10MB each"
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <TextareaField
        label="Additional Notes"
        placeholder="Signed MAR and dose photo attached for compliance audit."
        {...register("additionalNotes")}
      />

      <div className="flex flex-col gap-1 rounded-[12px] border border-border bg-card p-3.5">
        <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
          Final Review Checklist
        </span>
        <p className="mb-1 font-outfit text-[12px] text-muted-foreground">
          Confirm everything is complete before submitting.
        </p>
        <ChecklistRow label="Medication information confirmed" done={medicationInfoDone} />
        <ChecklistRow label="Administration details recorded" done={administrationDone} />
        <ChecklistRow label="Safety verification passed" done={safetyDone} />
        <ChecklistRow
          label="Supporting evidence attached"
          done={evidenceCount > 0}
          trailing={evidenceCount > 0 ? `${evidenceCount} file${evidenceCount === 1 ? "" : "s"}` : undefined}
        />
      </div>
    </>
  );
}
