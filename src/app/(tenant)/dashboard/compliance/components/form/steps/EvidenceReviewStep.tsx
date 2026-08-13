"use client";

import { Controller, useWatch } from "react-hook-form";

import FileUploadField from "@/components/shared/form/FileUploadField";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { COMPLIANCE_REVIEWER_OPTIONS, REVIEW_STATUS_OPTIONS } from "../../../complianceFormOptions";
import type { AuditTimelineEntry } from "../../../complianceFindingSchema";
import PersonPickerField from "../PersonPickerField";
import StepHeading from "../StepHeading";
import type { StepProps } from "./FindingDetailsStep";

export interface EvidenceReviewStepProps extends StepProps {
  auditTimeline: AuditTimelineEntry[];
}

export default function EvidenceReviewStep({ control, register, setValue, auditTimeline }: EvidenceReviewStepProps) {
  const completionNotes = useWatch({ control, name: "completionNotes" }) ?? "";

  return (
    <>
      <StepHeading title="Evidence Upload" description="Attach supporting documents that substantiate the finding and remediation" />

      <Controller
        name="evidenceFiles"
        control={control}
        render={({ field }) => (
          <FileUploadField
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            multiple
            hint="Maximum 25 MB per file · up to 10 files"
            value={field.value ?? []}
            onChange={field.onChange}
          />
        )}
      />

      <StepHeading title="Reviewer Assignment" description="Assign an approver and set the current review status" />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="reviewerId"
          control={control}
          render={({ field }) => (
            <PersonPickerField
              label="Reviewer"
              required
              options={COMPLIANCE_REVIEWER_OPTIONS}
              value={field.value}
              onSelect={(reviewer) => {
                field.onChange(reviewer?.id ?? "");
                setValue("reviewerName", reviewer?.name ?? "");
              }}
            />
          )}
        />
        <TextField label="Review Due" type="date" {...register("reviewDue")} />
        <Controller
          name="reviewStatus"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Status"
              required
              options={REVIEW_STATUS_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              containerClassName="sm:col-span-2"
            />
          )}
        />
      </div>

      <TextareaField
        label="Completion Notes"
        placeholder="Summarise the review outcome and any residual actions..."
        helperText={`${completionNotes.length} / 2000 characters`}
        {...register("completionNotes")}
      />

      {auditTimeline.length > 0 && (
        <div className="flex flex-col gap-3 rounded-[16px] border border-border bg-card p-4">
          <div className="flex flex-col gap-0.5">
            <h3 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Audit Timeline</h3>
            <p className="font-outfit text-[12px] text-muted-foreground">Immutable trail of every action taken on this finding</p>
          </div>
          <div className="flex flex-col gap-2.5">
            {auditTimeline.map((entry, index) => (
              <div key={`${entry.action}-${index}`} className="flex items-start gap-2.5">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-secondary" />
                <div className="flex min-w-0 flex-col">
                  <span className="font-outfit text-[12.5px] text-foreground">{entry.action}</span>
                  <span className="font-outfit text-[11px] text-muted-foreground">{entry.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
