import TextareaField from "@/components/shared/form/TextareaField";
import StepHeading from "../StepHeading";
import type { StepProps } from "./ContextStep";

export default function ImportantNotesStep({ register, errors }: StepProps) {
  return (
    <>
      <StepHeading
        title="Important Notes"
        description="Communicate the critical information the next shift needs."
      />

      <TextareaField
        label="Important Notes"
        required
        placeholder="Client John D. refused evening insulin — monitor glucose every 2 hours."
        error={errors.importantNotes?.message}
        {...register("importantNotes")}
      />
      <TextareaField
        label="Medication Reminder"
        placeholder="e.g., Client requires medication reminder at 8 PM."
        {...register("medicationReminder")}
      />
      <TextareaField
        label="Behavior Alert"
        placeholder="e.g., Monitor resident behavior changes."
        {...register("behaviorAlert")}
      />
    </>
  );
}
