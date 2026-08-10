import { Phone, Users } from "lucide-react";
import { Controller } from "react-hook-form";

import MultiSelectChips from "@/components/shared/form/MultiSelectChips";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import ModalSection from "@/components/shared/modal/ModalSection";
import {
  CARE_TEAM_OPTIONS,
  MANAGER_OPTIONS,
  STAFF_OPTIONS,
} from "../../../formSchema";
import type { StepProps } from "./BasicInfoStep";

export default function ManagementStep({ control, register, errors }: StepProps) {
  return (
    <>
      <ModalSection
        icon={<Users size={16} />}
        title="Management"
        description="Assign the leadership responsible for this residence."
      >
        <Controller
          name="primaryManager"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Primary Manager"
              required
              options={MANAGER_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.primaryManager?.message}
            />
          )}
        />
        <Controller
          name="assistantManager"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Assistant Manager"
              options={MANAGER_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
      </ModalSection>

      <ModalSection
        icon={<Users size={16} />}
        title="Assigned Staff & Care Team"
        description="Staff members and clinical team supporting this residence."
      >
        <Controller
          name="assignedStaff"
          control={control}
          render={({ field }) => (
            <MultiSelectChips
              label="Assigned Staff"
              options={STAFF_OPTIONS}
              value={field.value}
              onChange={field.onChange}
              placeholder="Add staff…"
            />
          )}
        />
        <Controller
          name="careTeam"
          control={control}
          render={({ field }) => (
            <MultiSelectChips
              label="Care Team"
              options={CARE_TEAM_OPTIONS}
              value={field.value}
              onChange={field.onChange}
              placeholder="Add care team…"
            />
          )}
        />
      </ModalSection>

      <ModalSection
        icon={<Phone size={16} />}
        title="Contact Information"
        description="Direct line for management enquiries and escalations."
      >
        <TextField
          label="Management Phone"
          {...register("managementPhone")}
        />
        <TextField
          label="Management Email"
          type="email"
          error={errors.managementEmail?.message}
          {...register("managementEmail")}
        />
      </ModalSection>
    </>
  );
}
