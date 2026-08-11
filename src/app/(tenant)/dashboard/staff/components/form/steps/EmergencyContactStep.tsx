import { Controller } from "react-hook-form";

import PhoneField from "@/components/shared/form/PhoneField";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import { RELATIONSHIP_OPTIONS } from "../../../formSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./PersonalInfoStep";

export default function EmergencyContactStep({ control, register, errors }: StepProps) {
  return (
    <>
      <StepHeading
        title="Emergency Contact"
        description="Who should be contacted in case of emergency."
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Emergency Contact Name"
          required
          placeholder="Jane Doe"
          error={errors.emergencyContactName?.message}
          {...register("emergencyContactName")}
        />
        <PhoneField
          label="Emergency Contact Phone"
          required
          error={errors.emergencyContactPhone?.message}
          {...register("emergencyContactPhone")}
        />
        <Controller
          name="relationship"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Relationship"
              placeholder="Select relationship"
              options={RELATIONSHIP_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <PhoneField label="Alternative Contact" {...register("alternativeContact")} />
      </div>
    </>
  );
}
