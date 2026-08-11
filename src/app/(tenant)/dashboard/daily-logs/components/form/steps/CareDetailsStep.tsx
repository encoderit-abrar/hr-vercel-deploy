import { Controller, useWatch } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { HYGIENE_OPTIONS, MOOD_OPTIONS, SLEEP_OPTIONS } from "../../../data";
import StepHeading from "../StepHeading";
import type { StepProps } from "./ContextStep";

export default function CareDetailsStep({ control, register, errors }: StepProps) {
  const communityOuting = useWatch({ control, name: "communityOuting" });

  return (
    <>
      <StepHeading
        title="Care Details"
        description="Record the resident's condition and activities during the shift."
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="mood"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Mood"
              required
              placeholder="Select mood"
              options={MOOD_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.mood?.message}
            />
          )}
        />
        <Controller
          name="sleep"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Sleep"
              placeholder="Select sleep quality"
              options={SLEEP_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <Controller
          name="hygiene"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Hygiene"
              placeholder="Select hygiene level"
              options={HYGIENE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <TextField
          label="Meals"
          placeholder="e.g., Breakfast completed, Lunch partial"
          {...register("meals")}
        />
      </div>

      <TextareaField
        label="Activities"
        required
        placeholder="Describe activities completed during the shift…"
        error={errors.activities?.message}
        {...register("activities")}
      />

      <Controller
        name="communityOuting"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Community Outing"
            description="Resident participated in an outside activity."
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />

      {communityOuting && (
        <TextareaField
          label="Outing Notes"
          placeholder="Details of the community outing…"
          {...register("outingNotes")}
        />
      )}
    </>
  );
}
