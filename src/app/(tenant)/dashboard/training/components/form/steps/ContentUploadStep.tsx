"use client";

import { Controller } from "react-hook-form";

import FileUploadField from "@/components/shared/form/FileUploadField";
import StepHeading from "../StepHeading";
import type { StepProps as InformationStepProps } from "./TrainingInformationStep";

export type StepProps = Pick<InformationStepProps, "control">;

export default function ContentUploadStep({ control }: StepProps) {
  return (
    <>
      <StepHeading title="Content Upload" description="Add the learning materials staff will study." />

      <Controller
        name="videoFiles"
        control={control}
        render={({ field }) => (
          <FileUploadField
            label="Training Video"
            hint="MP4, MOV or WebM · up to 2 GB"
            accept=".mp4,.mov,.webm"
            maxSizeMB={2048}
            value={field.value ?? []}
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        name="documentFiles"
        control={control}
        render={({ field }) => (
          <FileUploadField
            label="Documents (PDF / DOC)"
            hint="PDF, DOC or DOCX · up to 50 MB each"
            accept=".pdf,.doc,.docx"
            multiple
            maxSizeMB={50}
            value={field.value ?? []}
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        name="orientationFiles"
        control={control}
        render={({ field }) => (
          <FileUploadField
            label="Orientation Materials"
            hint="Slides, handouts or presentations"
            multiple
            value={field.value ?? []}
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        name="attachmentFiles"
        control={control}
        render={({ field }) => (
          <FileUploadField
            label="Additional Attachments"
            hint="Any supporting files"
            multiple
            value={field.value ?? []}
            onChange={field.onChange}
          />
        )}
      />
    </>
  );
}
