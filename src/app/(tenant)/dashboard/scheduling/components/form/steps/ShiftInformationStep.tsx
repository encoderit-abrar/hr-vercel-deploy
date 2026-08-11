import { Controller, type Control, type FieldErrors, type UseFormRegister, type UseFormSetValue } from "react-hook-form";

import DateField from "@/components/shared/form/DateField";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { RESIDENCES } from "../../../data";
import {
  BREAK_DURATION_OPTIONS,
  COVERAGE_LEVEL_OPTIONS,
  ROLE_OPTIONS,
  SHIFT_TYPE_OPTIONS,
  type ShiftFormValues,
} from "../../../shiftFormSchema";
import StepHeading from "../StepHeading";

const RESIDENCE_OPTIONS = RESIDENCES.map((r) => ({ value: r.name, label: r.name }));

export interface StepProps {
  control: Control<ShiftFormValues>;
  register: UseFormRegister<ShiftFormValues>;
  errors: FieldErrors<ShiftFormValues>;
  setValue: UseFormSetValue<ShiftFormValues>;
}

export default function ShiftInformationStep({ control, register, errors, setValue }: StepProps) {
  return (
    <>
      <StepHeading
        title="Shift Information"
        description="Set the timing, residence, and role coverage for this shift."
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="residence"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Residence"
              required
              placeholder="Select residence"
              options={RESIDENCE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.residence?.message}
            />
          )}
        />
        <Controller
          name="shiftType"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Shift Type"
              required
              options={SHIFT_TYPE_OPTIONS}
              value={field.value}
              onValueChange={(value) => {
                field.onChange(value);
                const preset = SHIFT_TYPE_OPTIONS.find((option) => option.value === value);
                if (preset && preset.value !== "Custom") {
                  setValue("startTime", preset.start);
                  setValue("endTime", preset.end);
                }
              }}
              error={errors.shiftType?.message}
            />
          )}
        />
        <Controller
          name="shiftDate"
          control={control}
          render={({ field }) => (
            <DateField
              label="Shift Date"
              required
              value={field.value ? new Date(field.value) : undefined}
              onChange={(date) => field.onChange(date ? date.toISOString().slice(0, 10) : "")}
              error={errors.shiftDate?.message}
            />
          )}
        />
        <Controller
          name="requiredRole"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Required Role"
              required
              placeholder="Select role"
              options={ROLE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.requiredRole?.message}
            />
          )}
        />
        <TextField
          label="Start Time"
          type="time"
          required
          error={errors.startTime?.message}
          {...register("startTime")}
        />
        <TextField
          label="End Time"
          type="time"
          required
          error={errors.endTime?.message}
          {...register("endTime")}
        />
        <Controller
          name="breakDuration"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Break Duration"
              options={BREAK_DURATION_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <Controller
          name="coverageLevel"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Coverage Level"
              options={COVERAGE_LEVEL_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <TextareaField
          label="Shift Notes"
          placeholder="Add any handover notes or special instructions for this shift…"
          containerClassName="sm:col-span-2"
          {...register("shiftNotes")}
        />
      </div>
    </>
  );
}
