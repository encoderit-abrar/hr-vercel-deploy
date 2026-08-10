import { Controller } from "react-hook-form";

import DateField from "@/components/shared/form/DateField";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { FUNDING_SOURCE_OPTIONS, RESIDENCE_OPTIONS } from "../../../formSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./BasicInfoStep";

export default function ResidenceAssignmentStep({ control, register, errors }: StepProps) {
  return (
    <>
      <StepHeading
        title="Residence Assignment"
        description="Assign the client to an active residence and capture admission details."
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="currentResidence"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Current Residence"
              required
              options={RESIDENCE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.currentResidence?.message}
            />
          )}
        />
        <Controller
          name="admissionDate"
          control={control}
          render={({ field }) => (
            <DateField
              label="Admission Date"
              required
              value={field.value ? new Date(field.value) : undefined}
              onChange={(date) => field.onChange(date ? date.toISOString().slice(0, 10) : "")}
              error={errors.admissionDate?.message}
            />
          )}
        />
        <TextField
          label="Room Number"
          placeholder="e.g., 204B"
          {...register("roomNumber")}
        />
        <Controller
          name="fundingSource"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Funding Source"
              placeholder="Select funding source"
              options={FUNDING_SOURCE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <TextareaField
          label="Assignment Notes"
          placeholder="Add any residence assignment notes…"
          containerClassName="sm:col-span-2"
          {...register("assignmentNotes")}
        />
      </div>

      <Controller
        name="setAsCurrentResidence"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Set as Current Residence"
            description="Marks this as the active residence"
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />
    </>
  );
}
