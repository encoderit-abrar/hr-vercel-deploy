"use client";

import { Controller } from "react-hook-form";

import FileUploadField from "@/components/shared/form/FileUploadField";
import TextareaField from "@/components/shared/form/TextareaField";
import NotificationChecklist from "../NotificationChecklist";
import StepHeading from "../StepHeading";
import type { StepProps } from "./IncidentDetailsStep";

export default function EvidenceSubmissionStep({ control, register }: StepProps) {
  return (
    <>
      <StepHeading title="Evidence & Submission" description="Attach evidence, add final notes, and confirm who's been notified." />

      <Controller
        name="evidenceFiles"
        control={control}
        render={({ field }) => (
          <FileUploadField
            label="Evidence (photos, documents)"
            accept=".pdf,.jpg,.jpeg,.png,.heic,.mp4,.mov"
            multiple
            hint="PDF, JPG, PNG, HEIC, MP4 · up to 10MB each"
            value={field.value ?? []}
            onChange={field.onChange}
          />
        )}
      />

      <TextareaField
        label="Transcription / Additional Notes"
        placeholder="Transcription / additional notes will appear here…"
        {...register("transcription")}
      />

      <Controller
        name="notifications"
        control={control}
        render={({ field }) => <NotificationChecklist value={field.value} onChange={field.onChange} />}
      />
    </>
  );
}
