import { Controller, type Control, type FieldErrors, type UseFormRegister } from "react-hook-form";

import DateField from "@/components/shared/form/DateField";
import FileUploadField from "@/components/shared/form/FileUploadField";
import PhoneField from "@/components/shared/form/PhoneField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import type { StaffFormValues } from "../../../formSchema";
import StepHeading from "../StepHeading";

export interface StepProps {
  control: Control<StaffFormValues>;
  register: UseFormRegister<StaffFormValues>;
  errors: FieldErrors<StaffFormValues>;
}

export default function PersonalInfoStep({ control, register, errors }: StepProps) {
  return (
    <>
      <StepHeading
        title="Personal Information"
        description="Core identity details for the staff profile."
      />

      <Controller
        name="photo"
        control={control}
        render={({ field }) => (
          <FileUploadField
            label="Staff Photo"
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
          label="First Name"
          required
          placeholder="Sarah"
          error={errors.firstName?.message}
          {...register("firstName")}
        />
        <TextField
          label="Last Name"
          required
          placeholder="Jenkins"
          error={errors.lastName?.message}
          {...register("lastName")}
        />
        <TextField
          label="Email"
          type="email"
          required
          placeholder="s.jenkins@mediflow.com"
          helperText="Must be unique within your organization"
          error={errors.email?.message}
          {...register("email")}
        />
        <PhoneField label="Phone" {...register("phone")} />
        <Controller
          name="dob"
          control={control}
          render={({ field }) => (
            <DateField
              label="Date of Birth"
              value={field.value ? new Date(field.value) : undefined}
              onChange={(date) => field.onChange(date ? date.toISOString().slice(0, 10) : "")}
              toDate={new Date()}
            />
          )}
        />
        <TextareaField
          label="Address"
          placeholder="Street, city, state, zip"
          containerClassName="sm:col-span-2"
          {...register("address")}
        />
      </div>
    </>
  );
}
