import { Controller } from "react-hook-form";

import MultiSelectChips from "@/components/shared/form/MultiSelectChips";
import PhoneField from "@/components/shared/form/PhoneField";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { RELATIONSHIP_OPTIONS, VISIBLE_UPDATES_OPTIONS } from "../../formSchema";
import StepHeading from "../form/StepHeading";
import type { StepProps } from "../form/steps/BasicInfoStep";

export default function FamilyGuardianSection({ control, register, errors }: StepProps) {
  return (
    <>
      <StepHeading
        title="Family / Guardian"
        description="Guardian contact information and family portal access settings."
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Guardian Name"
          placeholder="e.g., Mary Benson"
          {...register("guardianName")}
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
        <PhoneField label="Phone" placeholder="(555) 123-4567" {...register("guardianPhone")} />
        <TextField
          label="Email"
          type="email"
          placeholder="guardian@email.com"
          error={errors.guardianEmail?.message}
          {...register("guardianEmail")}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Controller
          name="emergencyContact"
          control={control}
          render={({ field }) => (
            <SwitchField
              label="Emergency Contact"
              description="Notify first in emergencies"
              checked={field.value}
              onCheckedChange={field.onChange}
              containerClassName="rounded-[10px] border border-border p-3.5"
              switchClassName="data-checked:bg-secondary"
            />
          )}
        />
        <Controller
          name="familyPortalAccess"
          control={control}
          render={({ field }) => (
            <SwitchField
              label="Enable Family Portal Access"
              description="Grants a secure family login"
              checked={field.value}
              onCheckedChange={field.onChange}
              containerClassName="rounded-[10px] border border-border p-3.5"
              switchClassName="data-checked:bg-secondary"
            />
          )}
        />
      </div>

      <Controller
        name="visibleUpdates"
        control={control}
        render={({ field }) => (
          <MultiSelectChips
            label="Visible Updates"
            helperText="Shown to family when portal access is on"
            options={VISIBLE_UPDATES_OPTIONS}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <TextareaField
        label="Notes"
        placeholder="Add family communication notes..."
        {...register("contactNotes")}
      />
    </>
  );
}
