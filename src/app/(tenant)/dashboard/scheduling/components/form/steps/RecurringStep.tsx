import { Controller, useWatch } from "react-hook-form";

import DateField from "@/components/shared/form/DateField";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import {
  ENDS_OPTIONS,
  RECURRENCE_FREQUENCY_OPTIONS,
  RECURRENCE_STAFF_HANDLING_OPTIONS,
} from "../../../shiftFormSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./ShiftInformationStep";
import WeekdayToggle from "./WeekdayToggle";

export default function RecurringStep({ control, register }: StepProps) {
  const isRecurring = useWatch({ control, name: "isRecurring" });
  const ends = useWatch({ control, name: "ends" });

  return (
    <>
      <StepHeading
        title="Recurring"
        description="Repeat this shift automatically on a set schedule."
      />

      <Controller
        name="isRecurring"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Repeat this shift"
            description="Automatically create this shift on a recurring basis."
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />

      {isRecurring && (
        <>
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
            <Controller
              name="recurrenceFrequency"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Frequency"
                  options={RECURRENCE_FREQUENCY_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />
            <Controller
              name="recurrenceStaffHandling"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Staff Assignment"
                  options={RECURRENCE_STAFF_HANDLING_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />
          </div>

          <Controller
            name="repeatOnDays"
            control={control}
            render={({ field }) => (
              <div className="flex flex-col gap-2">
                <label className="font-outfit text-[13px] font-medium text-foreground">
                  Repeat On
                </label>
                <WeekdayToggle value={field.value} onChange={field.onChange} />
              </div>
            )}
          />

          <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
            <Controller
              name="ends"
              control={control}
              render={({ field }) => (
                <div className="flex flex-col gap-2">
                  <label className="font-outfit text-[13px] font-medium text-foreground">
                    Ends
                  </label>
                  <div className="flex flex-col gap-2">
                    {ENDS_OPTIONS.map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center gap-2.5 rounded-[9px] border border-border bg-card px-3 py-2.5"
                      >
                        <input
                          type="radio"
                          name="ends"
                          checked={field.value === option.value}
                          onChange={() => field.onChange(option.value)}
                          className="size-4 accent-secondary"
                        />
                        <span className="font-outfit text-[13px] text-foreground">
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            />

            <div className="flex flex-col gap-4">
              {ends === "On a specific date" && (
                <Controller
                  name="endDate"
                  control={control}
                  render={({ field }) => (
                    <DateField
                      label="End Date"
                      value={field.value ? new Date(field.value) : undefined}
                      onChange={(date) =>
                        field.onChange(date ? date.toISOString().slice(0, 10) : "")
                      }
                    />
                  )}
                />
              )}
              {ends === "After a number of occurrences" && (
                <TextField
                  label="Number of Occurrences"
                  type="number"
                  min={1}
                  {...register("occurrenceCount")}
                />
              )}
            </div>
          </div>

          <TextareaField
            label="Recurrence Notes"
            placeholder="Optional notes about this recurring shift pattern…"
            {...register("recurrenceNotes")}
          />
        </>
      )}
    </>
  );
}
