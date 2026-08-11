import { Controller } from "react-hook-form";

import SegmentedField from "@/components/shared/form/SegmentedField";
import SwitchField from "@/components/shared/form/SwitchField";
import ModalSection from "@/components/shared/modal/ModalSection";
import { PLAN_STATUS_OPTIONS, RESIDENCE_TYPE_OPTIONS } from "../../planData";
import CheckboxCard from "./CheckboxCard";
import FieldGroupLabel from "./FieldGroupLabel";
import SectionNumber from "./SectionNumber";
import type { PlanFormSectionProps } from "./types";

export default function StatusSection({ control, errors }: PlanFormSectionProps) {
  return (
    <ModalSection
      icon={<SectionNumber n={5} />}
      title="Status & Availability"
      description="Control publishing and where this plan appears."
    >
      <div className="flex flex-col gap-2 sm:col-span-2">
        <FieldGroupLabel>Status</FieldGroupLabel>
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <SegmentedField
              options={PLAN_STATUS_OPTIONS.map((option) => ({
                value: option,
                label: option,
              }))}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>

      <Controller
        name="recommended"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Recommended Plan"
            description='Highlight this plan with a "Recommended" badge in the catalog.'
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="sm:col-span-2 rounded-[13px] border border-border p-3.5"
          />
        )}
      />

      <div className="flex flex-col gap-2 sm:col-span-2">
        <FieldGroupLabel required>Residence Type</FieldGroupLabel>
        <Controller
          name="residenceTypes"
          control={control}
          render={({ field }) => (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {RESIDENCE_TYPE_OPTIONS.map((type) => {
                const checked = field.value.includes(type);
                return (
                  <CheckboxCard
                    key={type}
                    label={type}
                    checked={checked}
                    onCheckedChange={(next) => {
                      field.onChange(
                        next
                          ? [...field.value, type]
                          : field.value.filter((value) => value !== type),
                      );
                    }}
                  />
                );
              })}
            </div>
          )}
        />
        {errors.residenceTypes?.message && (
          <span className="font-outfit text-[12.5px] text-critical">
            {errors.residenceTypes.message}
          </span>
        )}
      </div>
    </ModalSection>
  );
}
