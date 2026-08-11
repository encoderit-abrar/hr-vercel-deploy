import { Controller } from "react-hook-form";

import FileUploadField from "@/components/shared/form/FileUploadField";
import SelectField from "@/components/shared/form/SelectField";
import TextareaField from "@/components/shared/form/TextareaField";
import { Checkbox } from "@/components/ui/checkbox";
import { SUBMISSION_STATUS_OPTIONS } from "../../../data";
import StepHeading from "../StepHeading";
import type { StepProps } from "./ContextStep";
import FlagForAttentionFields from "./FlagForAttentionFields";

export default function NotesChecklistStep(props: StepProps) {
  const { control, register, errors } = props;

  return (
    <>
      <StepHeading
        title="Notes & Checklist"
        description="Add observations, checks and any supporting attachments."
      />

      <TextareaField
        label="Behavior Notes"
        required
        placeholder="Add resident behavior observations…"
        error={errors.behaviorNotes?.message}
        {...register("behaviorNotes")}
      />
      <TextareaField
        label="Appointment Notes"
        placeholder="Note any appointments or follow-ups…"
        {...register("appointmentNotes")}
      />

      <div className="flex flex-col gap-2">
        <label className="font-outfit text-[13px] font-medium text-foreground">
          Shift Checks
        </label>
        <div className="flex flex-wrap gap-4">
          <Controller
            name="wellnessCheckCompleted"
            control={control}
            render={({ field }) => (
              <label className="flex items-center gap-2">
                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                <span className="font-outfit text-[13px] text-foreground">
                  Wellness Check Completed
                </span>
              </label>
            )}
          />
          <Controller
            name="bedCheckCompleted"
            control={control}
            render={({ field }) => (
              <label className="flex items-center gap-2">
                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                <span className="font-outfit text-[13px] text-foreground">
                  Bed Check Completed
                </span>
              </label>
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="voiceNote"
          control={control}
          render={({ field }) => (
            <FileUploadField
              label="Voice Note / Transcription"
              accept="audio/*"
              hint="Audio file · up to 10MB"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        <Controller
          name="attachment"
          control={control}
          render={({ field }) => (
            <FileUploadField
              label="Attachment"
              accept="image/*,.pdf,.doc,.docx"
              hint="Image, PDF or document · up to 10MB"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>

      <Controller
        name="submissionStatus"
        control={control}
        render={({ field }) => (
          <SelectField
            label="Submission Status"
            options={SUBMISSION_STATUS_OPTIONS}
            value={field.value}
            onValueChange={field.onChange}
          />
        )}
      />

      <FlagForAttentionFields {...props} />
    </>
  );
}
