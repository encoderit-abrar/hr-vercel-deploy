"use client";

import { Controller, useWatch } from "react-hook-form";

import MultiSelectChips from "@/components/shared/form/MultiSelectChips";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import { trainingEstimatedReach } from "../../../trainingFormSchema";
import {
  ASSIGN_TO_OPTIONS,
  REMINDER_CHANNEL_OPTIONS,
  REMINDER_SCHEDULE_OPTIONS,
  RESIDENCE_OPTIONS,
  ROLE_OPTIONS,
} from "../../../trainingFormOptions";
import RadioCardGroup from "../RadioCardGroup";
import StaffAssignPicker from "../StaffAssignPicker";
import StepHeading from "../StepHeading";
import type { StepProps as InformationStepProps } from "./TrainingInformationStep";

export type StepProps = InformationStepProps;

export default function AssignmentRulesStep({ control, register, errors }: StepProps) {
  const assignTo = useWatch({ control, name: "assignTo" }) ?? "All Staff";
  const roles = useWatch({ control, name: "roles" }) ?? [];
  const residences = useWatch({ control, name: "residences" }) ?? [];
  const staffIds = useWatch({ control, name: "staffIds" }) ?? [];
  const reach = trainingEstimatedReach({ assignTo, roles, residences, staffIds });

  return (
    <>
      <StepHeading title="Assignment Rules" description="Choose who must take this training and set deadlines." />

      <Controller
        name="assignTo"
        control={control}
        render={({ field }) => (
          <RadioCardGroup
            label="Assign To"
            required
            columns="sm:grid-cols-2 lg:grid-cols-4"
            options={ASSIGN_TO_OPTIONS}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      {assignTo === "Specific Roles" && (
        <Controller
          name="roles"
          control={control}
          render={({ field }) => (
            <MultiSelectChips label="Roles" helperText="Multi-select" options={ROLE_OPTIONS} value={field.value} onChange={field.onChange} placeholder="Add role…" />
          )}
        />
      )}

      {assignTo === "Specific Residence" && (
        <Controller
          name="residences"
          control={control}
          render={({ field }) => (
            <MultiSelectChips label="Residences" options={RESIDENCE_OPTIONS} value={field.value} onChange={field.onChange} placeholder="Add residence…" />
          )}
        />
      )}

      {assignTo === "Individual Staff" && (
        <Controller name="staffIds" control={control} render={({ field }) => <StaffAssignPicker value={field.value} onChange={field.onChange} />} />
      )}

      <p className="font-outfit text-[12.5px] font-semibold text-secondary">Estimated reach: {reach} staff members</p>

      <Controller
        name="mandatory"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Mandatory Training"
            description="Staff cannot dismiss this assignment"
            checked={field.value}
            onCheckedChange={field.onChange}
          />
        )}
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField label="Due Date" required type="date" error={errors.dueDate?.message} {...register("dueDate")} />
        <TextField label="Start Date" type="date" {...register("startDate")} />
      </div>

      <Controller
        name="reminderSchedule"
        control={control}
        render={({ field }) => (
          <MultiSelectChips label="Reminder Schedule" options={REMINDER_SCHEDULE_OPTIONS} value={field.value} onChange={field.onChange} placeholder="Add reminder…" />
        )}
      />

      <Controller
        name="reminderChannels"
        control={control}
        render={({ field }) => (
          <MultiSelectChips label="Reminder Channels" options={REMINDER_CHANNEL_OPTIONS} value={field.value} onChange={field.onChange} placeholder="Add channel…" />
        )}
      />
    </>
  );
}
