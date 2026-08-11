import { Controller } from "react-hook-form";

import MultiSelectChips from "@/components/shared/form/MultiSelectChips";
import SelectField from "@/components/shared/form/SelectField";
import { RESIDENCE_OPTIONS } from "../../../formSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./PersonalInfoStep";

export default function ResidenceAssignmentStep({ control, errors }: StepProps) {
  return (
    <>
      <StepHeading
        title="Residence Assignment"
        description="Assign this staff member to one or more residences."
      />

      <Controller
        name="assignedResidences"
        control={control}
        render={({ field }) => (
          <MultiSelectChips
            label="Assigned Residences"
            required
            options={RESIDENCE_OPTIONS}
            value={field.value}
            onChange={field.onChange}
            placeholder="Add residence…"
            error={errors.assignedResidences?.message}
          />
        )}
      />

      <Controller
        name="primaryResidence"
        control={control}
        render={({ field }) => (
          <SelectField
            label="Primary Residence"
            placeholder="Select primary residence"
            options={RESIDENCE_OPTIONS}
            value={field.value}
            onValueChange={field.onChange}
          />
        )}
      />
    </>
  );
}
