"use client";

import { Controller } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import { TASK_END_CONDITION_OPTIONS, TASK_FREQUENCY_OPTIONS, TASK_ROTATION_OPTIONS } from "../../taskFormOptions";
import type { StepProps } from "./TaskDetailsFields";

export default function RecurringFieldsSection({ control }: StepProps) {
  return (
    <Controller
      name="recurringEnabled"
      control={control}
      render={({ field: recurringField }) => (
        <div className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-4">
          <SwitchField
            label="Recurring Task"
            description="Repeat this task on a schedule and rotate it between staff"
            checked={recurringField.value}
            onCheckedChange={recurringField.onChange}
          />

          {recurringField.value && (
            <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-3">
              <Controller
                name="frequency"
                control={control}
                render={({ field }) => (
                  <SelectField
                    label="Frequency"
                    required
                    placeholder="Select frequency"
                    options={TASK_FREQUENCY_OPTIONS}
                    value={field.value}
                    onValueChange={field.onChange}
                  />
                )}
              />
              <Controller
                name="rotation"
                control={control}
                render={({ field }) => (
                  <SelectField
                    label="Rotation"
                    placeholder="Select rotation"
                    options={TASK_ROTATION_OPTIONS}
                    value={field.value}
                    onValueChange={field.onChange}
                  />
                )}
              />
              <Controller
                name="endCondition"
                control={control}
                render={({ field }) => (
                  <SelectField
                    label="End Condition"
                    placeholder="Select end condition"
                    options={TASK_END_CONDITION_OPTIONS}
                    value={field.value}
                    onValueChange={field.onChange}
                  />
                )}
              />
            </div>
          )}
        </div>
      )}
    />
  );
}
