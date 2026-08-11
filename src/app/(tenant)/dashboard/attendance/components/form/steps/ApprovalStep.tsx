import { Info } from "lucide-react";
import { Controller, useWatch } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { cn } from "@/lib/utils";
import { REVIEWER_OPTIONS } from "../../../data";
import { APPROVAL_STATUS_OPTIONS, type ApprovalStatus } from "../../../manualEntryFormSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./AttendanceDetailsStep";

const STATUS_STYLES: Record<ApprovalStatus, string> = {
  Pending: "border-warning bg-warning-bg text-warning",
  Approved: "border-success bg-success-bg text-success",
  Rejected: "border-critical bg-critical-bg text-critical",
};

const BANNER_COPY: Record<ApprovalStatus, { title: string; body: string }> = {
  Pending: {
    title: "Awaiting supervisor review",
    body: "This correction will update payroll once a supervisor approves it. Assigned staff will be notified of the outcome.",
  },
  Approved: {
    title: "Correction approved",
    body: "This correction will update the attendance record and payroll immediately. Assigned staff will be notified.",
  },
  Rejected: {
    title: "Correction rejected",
    body: "This correction will not be applied. The original attendance record stays unchanged. Assigned staff will be notified.",
  },
};

export default function ApprovalStep({ control, register }: StepProps) {
  const approvalStatus = useWatch({ control, name: "approvalStatus" });
  const banner = BANNER_COPY[approvalStatus];

  return (
    <>
      <StepHeading
        title="Approval"
        description="Set the review status and add any internal notes for this correction."
      />

      <Controller
        name="approvalStatus"
        control={control}
        render={({ field }) => (
          <div className="flex flex-col gap-2">
            <label className="font-outfit text-[13px] font-medium text-foreground">
              Supervisor Approval <span className="text-destructive">*</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {APPROVAL_STATUS_OPTIONS.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => field.onChange(status)}
                  className={cn(
                    "flex h-[46px] items-center justify-center rounded-[10px] border font-outfit text-[13.5px] font-semibold transition-colors",
                    field.value === status
                      ? STATUS_STYLES[status]
                      : "border-border bg-card text-muted-foreground hover:bg-muted/50",
                  )}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        )}
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="assignedReviewer"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Assigned Reviewer"
              placeholder="Select reviewer"
              options={REVIEWER_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <TextField label="Submitted By" readOnly disabled {...register("submittedBy")} />
      </div>

      <TextareaField
        label="Admin Note"
        placeholder="Add internal notes visible to reviewers only…"
        {...register("adminNote")}
      />

      <div className="flex items-start gap-3 rounded-[12px] border border-warning/25 bg-warning-bg p-4">
        <Info size={16} className="mt-0.5 shrink-0 text-warning" />
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[13px] font-semibold text-foreground">
            {banner.title}
          </span>
          <span className="font-outfit text-[12.5px] text-muted-foreground">{banner.body}</span>
        </div>
      </div>
    </>
  );
}
