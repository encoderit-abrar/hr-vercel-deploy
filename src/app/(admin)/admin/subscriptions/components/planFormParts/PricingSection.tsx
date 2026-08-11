import { DollarSign } from "lucide-react";
import { Controller } from "react-hook-form";

import SegmentedField from "@/components/shared/form/SegmentedField";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import ModalSection from "@/components/shared/modal/ModalSection";
import { BILLING_CYCLE_OPTIONS } from "../../planData";
import { CURRENCY_OPTIONS, TRIAL_PERIOD_OPTIONS } from "./constants";
import FieldGroupLabel from "./FieldGroupLabel";
import SectionNumber from "./SectionNumber";
import type { PlanFormSectionProps } from "./types";

export default function PricingSection({ control, register, errors }: PlanFormSectionProps) {
  return (
    <ModalSection
      icon={<SectionNumber n={2} />}
      title="Pricing & Billing"
      description="Set the price points and how customers are charged."
    >
      <TextField
        label="Monthly Price"
        required
        leadingIcon={<DollarSign />}
        placeholder="149.00"
        error={errors.monthlyPrice?.message}
        {...register("monthlyPrice")}
      />
      <TextField
        label="Annual Price"
        leadingIcon={<DollarSign />}
        placeholder="1,430.00"
        helperText="Leave blank to hide annual billing."
        {...register("annualPrice")}
      />
      <div className="flex flex-col gap-2 sm:col-span-2">
        <FieldGroupLabel required>Billing Cycle</FieldGroupLabel>
        <Controller
          name="billingCycle"
          control={control}
          render={({ field }) => (
            <SegmentedField
              options={BILLING_CYCLE_OPTIONS.map((option) => ({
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
        name="currency"
        control={control}
        render={({ field }) => (
          <SelectField
            label="Currency"
            options={CURRENCY_OPTIONS}
            value={field.value}
            onValueChange={field.onChange}
          />
        )}
      />
      <Controller
        name="trialPeriod"
        control={control}
        render={({ field }) => (
          <SelectField
            label="Trial Period"
            options={TRIAL_PERIOD_OPTIONS}
            value={field.value}
            onValueChange={field.onChange}
          />
        )}
      />
    </ModalSection>
  );
}
