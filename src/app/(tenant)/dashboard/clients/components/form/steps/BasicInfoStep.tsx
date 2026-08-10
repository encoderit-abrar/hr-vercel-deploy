import { Controller, type Control, type FieldErrors, type UseFormRegister } from "react-hook-form";

import DateField from "@/components/shared/form/DateField";
import FileUploadField from "@/components/shared/form/FileUploadField";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import {
  CARE_LEVEL_OPTIONS,
  CLIENT_STATUS_OPTIONS,
  GENDER_OPTIONS,
  type ClientFormValues,
} from "../../../formSchema";
import StepHeading from "../StepHeading";

export interface StepProps {
  control: Control<ClientFormValues>;
  register: UseFormRegister<ClientFormValues>;
  errors: FieldErrors<ClientFormValues>;
}

export default function BasicInfoStep({ control, register, errors }: StepProps) {
  return (
    <>
      <StepHeading
        title="Basic Information"
        description="Personal identity and care classification for the client profile."
      />

      <Controller
        name="photo"
        control={control}
        render={({ field }) => (
          <FileUploadField
            label="Client Photo"
            accept="image/*"
            hint="Image only • JPG, PNG up to 5MB"
            maxSizeMB={5}
            previewImage
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Full Name"
          required
          placeholder="John Doe"
          error={errors.fullName?.message}
          {...register("fullName")}
        />
        <Controller
          name="dob"
          control={control}
          render={({ field }) => (
            <DateField
              label="Date of Birth"
              required
              value={field.value ? new Date(field.value) : undefined}
              onChange={(date) => field.onChange(date ? date.toISOString().slice(0, 10) : "")}
              error={errors.dob?.message}
              toDate={new Date()}
            />
          )}
        />
        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Gender"
              placeholder="Select gender"
              options={GENDER_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <Controller
          name="careLevel"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Care Level"
              required
              options={CARE_LEVEL_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.careLevel?.message}
            />
          )}
        />
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Status"
              required
              options={CLIENT_STATUS_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.status?.message}
              containerClassName="sm:col-span-2"
            />
          )}
        />
      </div>
    </>
  );
}
