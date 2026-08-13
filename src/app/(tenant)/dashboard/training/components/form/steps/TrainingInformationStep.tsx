"use client";

import { Controller, useWatch, type Control, type FieldErrors, type UseFormRegister } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import type { TrainingFormValues } from "../../../trainingFormSchema";
import { DURATION_UNIT_OPTIONS, EXPIRY_PERIOD_OPTIONS, TRAINING_CATEGORY_OPTIONS, TRAINING_TYPE_OPTIONS } from "../../../trainingFormOptions";
import RadioCardGroup from "../RadioCardGroup";
import StepHeading from "../StepHeading";

export interface StepProps {
  control: Control<TrainingFormValues>;
  register: UseFormRegister<TrainingFormValues>;
  errors: FieldErrors<TrainingFormValues>;
}

export default function TrainingInformationStep({ control, register, errors }: StepProps) {
  const description = useWatch({ control, name: "description" }) ?? "";
  const expiryPeriod = useWatch({ control, name: "expiryPeriod" });

  return (
    <>
      <StepHeading title="Training Information" description="Basic details that identify this training module." />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Training Title"
          required
          placeholder="e.g. Medication Administration Competency 2026"
          error={errors.title?.message}
          {...register("title")}
        />
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Category"
              required
              placeholder="Select category"
              options={TRAINING_CATEGORY_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.category?.message}
            />
          )}
        />
      </div>

      <Controller
        name="type"
        control={control}
        render={({ field }) => (
          <RadioCardGroup
            label="Training Type"
            required
            columns="sm:grid-cols-3"
            options={TRAINING_TYPE_OPTIONS.map((o) => ({ value: o.value, label: o.label as string, description: "" }))}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <TextareaField
        label="Description"
        helperText={`Optional · max 500 chars · ${description.length} / 500`}
        maxLength={500}
        {...register("description")}
      />

      <Controller
        name="expiryPeriod"
        control={control}
        render={({ field }) => (
          <RadioCardGroup
            label="Expiry / Renewal Period"
            required
            columns="sm:grid-cols-4"
            options={EXPIRY_PERIOD_OPTIONS}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      {expiryPeriod === "Custom" && (
        <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
          <TextField
            label="Custom Duration"
            type="number"
            placeholder="18"
            {...register("customDurationValue", { valueAsNumber: true })}
          />
          <Controller
            name="customDurationUnit"
            control={control}
            render={({ field }) => (
              <SelectField label="Unit" options={DURATION_UNIT_OPTIONS} value={field.value} onValueChange={field.onChange} />
            )}
          />
        </div>
      )}
    </>
  );
}
