import { Controller } from "react-hook-form";

import TagInputField from "@/components/shared/form/TagInputField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import StepHeading from "../StepHeading";
import type { StepProps } from "./BasicInfoStep";

export default function MedicalInformationStep({ control, register }: StepProps) {
  return (
    <>
      <StepHeading
        title="Medical Information"
        description="Document medical context, safety risks, allergies, and care considerations."
      />

      <Controller
        name="allergies"
        control={control}
        render={({ field }) => (
          <TagInputField
            label="Allergies"
            placeholder="Type an allergy and press Enter…"
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />
      <Controller
        name="diagnoses"
        control={control}
        render={({ field }) => (
          <TagInputField
            label="Diagnoses"
            placeholder="Type a diagnosis and press Enter…"
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />
      <Controller
        name="currentMedications"
        control={control}
        render={({ field }) => (
          <TagInputField
            label="Current Medications"
            placeholder="Type a medication and press Enter…"
            helperText="Detailed medication records belong in the MAR module."
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Doctor Name"
          placeholder="e.g., Dr. Sarah Miller"
          {...register("doctorName")}
        />
        <TextField
          label="Pharmacy Name"
          placeholder="e.g., Oak Pharmacy"
          {...register("pharmacyName")}
        />
      </div>

      <TextareaField
        label="Behavioral Triggers"
        placeholder="e.g., Loud noises, crowds"
        {...register("behavioralTriggers")}
      />
      <TextareaField
        label="Safety Plan Notes"
        placeholder="e.g., Call guardian first, remove sharp objects."
        {...register("safetyPlanNotes")}
      />
    </>
  );
}
