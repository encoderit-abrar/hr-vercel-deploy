import { Controller } from "react-hook-form";

import DateField from "@/components/shared/form/DateField";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import {
  DUTY_STATUS_OPTIONS,
  EMPLOYMENT_TYPE_OPTIONS,
  PAYMENT_DURATION_OPTIONS,
  ROLE_OPTIONS,
} from "../../../formSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./PersonalInfoStep";

export default function EmploymentInfoStep({ control, register, errors }: StepProps) {
  return (
    <>
      <StepHeading
        title="Employment Information"
        description="Role, schedule, and compensation terms."
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Staff ID"
          required
          helperText="Auto-generated, editable"
          error={errors.staffId?.message}
          {...register("staffId")}
        />
        <Controller
          name="role"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Position / Role"
              required
              placeholder="Select role"
              options={ROLE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.role?.message}
            />
          )}
        />
        <Controller
          name="employmentType"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Employment Type"
              required
              options={EMPLOYMENT_TYPE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.employmentType?.message}
            />
          )}
        />
        <Controller
          name="hireDate"
          control={control}
          render={({ field }) => (
            <DateField
              label="Hire Date"
              required
              value={field.value ? new Date(field.value) : undefined}
              onChange={(date) => field.onChange(date ? date.toISOString().slice(0, 10) : "")}
              error={errors.hireDate?.message}
            />
          )}
        />
        <TextField
          label="Hourly Rate ($)"
          type="number"
          placeholder="e.g., 28.50"
          {...register("hourlyRate")}
        />
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Status"
              required
              options={DUTY_STATUS_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.status?.message}
            />
          )}
        />
        <Controller
          name="paymentDuration"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Payment Duration"
              required
              options={PAYMENT_DURATION_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.paymentDuration?.message}
              containerClassName="sm:col-span-2"
            />
          )}
        />
        <TextareaField
          label="Training Records"
          placeholder="Notes on completed or in-progress training…"
          containerClassName="sm:col-span-2"
          {...register("trainingRecords")}
        />
      </div>
    </>
  );
}
