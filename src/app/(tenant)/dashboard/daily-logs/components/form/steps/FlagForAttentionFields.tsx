import { Controller, useWatch } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextareaField from "@/components/shared/form/TextareaField";
import { FLAG_CATEGORY_OPTIONS } from "../../../data";
import type { StepProps } from "./ContextStep";

export default function FlagForAttentionFields({ control, register, errors }: StepProps) {
  const flagForAttention = useWatch({ control, name: "flagForAttention" });

  return (
    <>
      <Controller
        name="flagForAttention"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Flag for Attention"
            description="Surface this note in the Priority Notes queue for admin review."
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-warning/25 bg-warning-bg p-3.5"
            switchClassName="data-checked:bg-warning"
          />
        )}
      />

      {flagForAttention && (
        <>
          <Controller
            name="flagCategory"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Flag Category"
                required
                placeholder="Select category"
                options={FLAG_CATEGORY_OPTIONS}
                value={field.value}
                onValueChange={field.onChange}
                error={errors.flagCategory?.message}
              />
            )}
          />
          <TextareaField
            label="Flag Note"
            required
            placeholder="Short note shown in the Priority Notes queue…"
            error={errors.flagNote?.message}
            {...register("flagNote")}
          />
        </>
      )}
    </>
  );
}
