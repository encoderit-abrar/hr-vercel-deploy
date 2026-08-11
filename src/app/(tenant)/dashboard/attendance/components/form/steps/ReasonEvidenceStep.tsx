import { Controller } from "react-hook-form";

import FileUploadField from "@/components/shared/form/FileUploadField";
import SelectField from "@/components/shared/form/SelectField";
import TextareaField from "@/components/shared/form/TextareaField";
import { REASON_CATEGORY_OPTIONS } from "../../../data";
import StepHeading from "../StepHeading";
import type { StepProps } from "./AttendanceDetailsStep";

export default function ReasonEvidenceStep({ control, register, errors }: StepProps) {
  return (
    <>
      <StepHeading
        title="Reason & Evidence"
        description="Document why this correction is required and attach supporting proof."
      />

      <Controller
        name="reasonCategory"
        control={control}
        render={({ field }) => (
          <SelectField
            label="Reason Category"
            required
            placeholder="Select a reason"
            options={REASON_CATEGORY_OPTIONS}
            value={field.value}
            onValueChange={field.onChange}
            error={errors.reasonCategory?.message}
          />
        )}
      />

      <TextareaField
        label="Reason Notes"
        required
        placeholder="Explain why this attendance correction is required…"
        error={errors.reasonNotes?.message}
        {...register("reasonNotes")}
      />

      <Controller
        name="evidenceFiles"
        control={control}
        render={({ field }) => (
          <FileUploadField
            label="Evidence Attachment"
            accept="image/*,.pdf,.doc,.docx"
            multiple
            hint="Image, PDF or document · up to 10MB"
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />
    </>
  );
}
