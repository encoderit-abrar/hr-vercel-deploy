import { Controller, useWatch } from "react-hook-form";

import DateField from "@/components/shared/form/DateField";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import {
  AWARD_METHOD_OPTIONS,
  ELIGIBLE_ROLE_OPTIONS,
  PRIORITY_OPTIONS,
} from "../../../shiftFormSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./ShiftInformationStep";

export default function OpenShiftStep({ control, register }: StepProps) {
  const isOpenShift = useWatch({ control, name: "isOpenShift" });
  const eligibleRoles = useWatch({ control, name: "eligibleRoles" }) ?? [];

  return (
    <>
      <StepHeading
        title="Open Shift"
        description="Leave this shift open for eligible staff to bid on."
      />

      <Controller
        name="isOpenShift"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Make this an open shift"
            description="Eligible staff can submit bids until the deadline."
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />

      {isOpenShift && (
        <>
          <Controller
            name="eligibleRoles"
            control={control}
            render={({ field }) => (
              <div className="flex flex-col gap-2">
                <label className="font-outfit text-[13px] font-medium text-foreground">
                  Eligible Roles
                </label>
                <div className="flex flex-wrap gap-2">
                  {ELIGIBLE_ROLE_OPTIONS.map((role) => {
                    const selected = eligibleRoles.includes(role.value);
                    return (
                      <button
                        key={role.value}
                        type="button"
                        onClick={() =>
                          field.onChange(
                            selected
                              ? eligibleRoles.filter((r: string) => r !== role.value)
                              : [...eligibleRoles, role.value],
                          )
                        }
                        className={
                          selected
                            ? "rounded-full border border-secondary/40 bg-secondary/10 px-3.5 py-1.5 font-outfit text-[12.5px] font-semibold text-secondary"
                            : "rounded-full border border-border bg-card px-3.5 py-1.5 font-outfit text-[12.5px] font-medium text-muted-foreground transition-colors hover:border-secondary/40 hover:text-secondary"
                        }
                      >
                        {role.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          />

          <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
            <Controller
              name="biddingDeadlineDate"
              control={control}
              render={({ field }) => (
                <DateField
                  label="Bidding Deadline"
                  required
                  value={field.value ? new Date(field.value) : undefined}
                  onChange={(date) => field.onChange(date ? date.toISOString().slice(0, 10) : "")}
                />
              )}
            />
            <TextField
              label="Deadline Time"
              type="time"
              required
              {...register("biddingDeadlineTime")}
            />
            <TextField
              label="Maximum Bids"
              type="number"
              min={1}
              {...register("maxBids")}
            />
            <Controller
              name="priority"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Priority"
                  options={PRIORITY_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />
            <Controller
              name="awardMethod"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Award Method"
                  options={AWARD_METHOD_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                  containerClassName="sm:col-span-2"
                />
              )}
            />
          </div>

          <TextareaField
            label="Note to Bidders"
            placeholder="Describe requirements or context to help staff decide…"
            {...register("noteToBidders")}
          />
        </>
      )}
    </>
  );
}
