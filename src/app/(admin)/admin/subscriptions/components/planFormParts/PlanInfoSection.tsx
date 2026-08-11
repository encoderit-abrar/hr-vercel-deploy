import { Controller } from "react-hook-form";

import SegmentedField from "@/components/shared/form/SegmentedField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import ModalSection from "@/components/shared/modal/ModalSection";
import { PLAN_TYPE_OPTIONS } from "../../planData";
import FieldGroupLabel from "./FieldGroupLabel";
import SectionNumber from "./SectionNumber";
import type { PlanFormSectionProps } from "./types";

export default function PlanInfoSection({ control, register, errors }: PlanFormSectionProps) {
  return (
    <ModalSection
      icon={<SectionNumber n={1} />}
      title="Plan Information"
      description="Name, type, and how this plan is identified."
    >
      <TextField
        label="Plan Name"
        required
        placeholder="e.g. Professional"
        error={errors.name?.message}
        {...register("name")}
      />
      <TextField
        label="Plan Code / Identifier"
        placeholder="plan_pro"
        helperText="Used in the API and billing exports."
        {...register("code")}
      />
      <div className="flex flex-col gap-2 sm:col-span-2">
        <FieldGroupLabel required>Plan Type</FieldGroupLabel>
        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <SegmentedField
              options={PLAN_TYPE_OPTIONS.map((option) => ({
                value: option,
                label: option,
              }))}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>
      <TextareaField
        label="Plan Description"
        containerClassName="sm:col-span-2"
        placeholder="Describe who this plan is for and what makes it different."
        {...register("description")}
      />
    </ModalSection>
  );
}
