"use client";

import { Controller, useWatch, type Control, type FieldErrors, type UseFormRegister, type UseFormSetValue } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import type { IncidentFormValues } from "../../../incidentFormSchema";
import { CATEGORY_DETAIL_PROMPT, DETECTED_DURING_OPTIONS, INCIDENT_CATEGORY_OPTIONS } from "../../../incidentFormOptions";
import StepHeading from "../StepHeading";

export interface StepProps {
  control: Control<IncidentFormValues>;
  register: UseFormRegister<IncidentFormValues>;
  errors: FieldErrors<IncidentFormValues>;
  setValue: UseFormSetValue<IncidentFormValues>;
}

const SEVERITY_OPTIONS = [
  { value: "Critical", label: "Critical" },
  { value: "High", label: "High" },
  { value: "Medium", label: "Medium" },
  { value: "Low", label: "Low" },
];

export default function IncidentDetailsStep({ control, register, errors }: StepProps) {
  const category = useWatch({ control, name: "category" });
  const detailPrompt = category ? CATEGORY_DETAIL_PROMPT[category] : undefined;

  return (
    <>
      <StepHeading title="Incident Details" description="Capture what happened, when, and how serious it is." />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Incident Category"
              required
              placeholder="Select category"
              options={INCIDENT_CATEGORY_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.category?.message}
            />
          )}
        />
        <TextField
          label="Incident Title"
          required
          placeholder="e.g. Client refused morning medication"
          error={errors.title?.message}
          {...register("title")}
        />
      </div>

      {detailPrompt && (
        <TextareaField
          label="Category Details (optional)"
          placeholder={detailPrompt}
          {...register("categoryDetail")}
        />
      )}

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-3">
        <TextField
          label="Incident Date"
          required
          type="date"
          error={errors.date?.message}
          {...register("date")}
        />
        <TextField
          label="Incident Time"
          required
          type="time"
          error={errors.time?.message}
          {...register("time")}
        />
        <TextField label="Time Ended (optional)" type="time" {...register("endTime")} />
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="severity"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Severity"
              required
              placeholder="Select severity"
              options={SEVERITY_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.severity?.message}
            />
          )}
        />
        <Controller
          name="detectedDuring"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Detected During (optional)"
              placeholder="Select context"
              options={DETECTED_DURING_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
      </div>

      <TextareaField
        label="Incident Description"
        required
        placeholder="Describe the events in chronological order — who, what, when, and where."
        error={errors.description?.message}
        {...register("description")}
      />
    </>
  );
}
