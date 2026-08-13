"use client";

import { Controller, useWatch, type Control, type FieldErrors, type UseFormRegister, type UseFormSetValue } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import type { TaskFormValues } from "../../taskFormSchema";
import { TASK_CLIENT_OPTIONS, TASK_RESIDENCE_OPTIONS, TASK_ROOM_AREA_OPTIONS, TASK_STAFF_OPTIONS, SUGGESTED_ASSIGNEE } from "../../taskFormOptions";
import PersonPickerField from "./PersonPickerField";
import StaffPickerField from "./StaffPickerField";
import SuggestedAssigneeCard from "./SuggestedAssigneeCard";

export interface StepProps {
  control: Control<TaskFormValues>;
  register: UseFormRegister<TaskFormValues>;
  errors: FieldErrors<TaskFormValues>;
  setValue: UseFormSetValue<TaskFormValues>;
}

export default function TaskDetailsFields({ control, register, errors, setValue }: StepProps) {
  const residence = useWatch({ control, name: "residence" });
  const assignedStaffIds = useWatch({ control, name: "assignedStaffIds" }) ?? [];
  const roomOptions = TASK_ROOM_AREA_OPTIONS[residence] ?? [];

  return (
    <>
      <div className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-4">
        <h3 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Residence Information</h3>
        <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
          <Controller
            name="residence"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Select Residence"
                required
                placeholder="Select Residence"
                options={TASK_RESIDENCE_OPTIONS}
                value={field.value}
                onValueChange={(value) => {
                  field.onChange(value);
                  setValue("roomArea", "");
                }}
                error={errors.residence?.message}
              />
            )}
          />
          <Controller
            name="roomArea"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Room / Area"
                required
                placeholder="Select Room / Area"
                options={roomOptions}
                value={field.value}
                onValueChange={field.onChange}
                error={errors.roomArea?.message}
              />
            )}
          />
          <Controller
            name="patientName"
            control={control}
            render={({ field }) => (
              <PersonPickerField
                label="Patient Name (Optional)"
                options={TASK_CLIENT_OPTIONS}
                value={TASK_CLIENT_OPTIONS.find((c) => c.name === field.value)?.id}
                onSelect={(person) => field.onChange(person?.name ?? "")}
                containerClassName="sm:col-span-2"
              />
            )}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Controller
          name="assignedStaffIds"
          control={control}
          render={({ field }) => (
            <StaffPickerField
              options={TASK_STAFF_OPTIONS}
              value={field.value}
              error={errors.assignedStaffIds?.message}
              onChange={(ids, names) => {
                field.onChange(ids);
                setValue("assignedStaffNames", names);
              }}
            />
          )}
        />
        <SuggestedAssigneeCard
          person={SUGGESTED_ASSIGNEE}
          alreadyAdded={assignedStaffIds.includes(SUGGESTED_ASSIGNEE.id)}
          onAdd={(person) => {
            const nextIds = [...assignedStaffIds, person.id];
            setValue("assignedStaffIds", nextIds);
            setValue(
              "assignedStaffNames",
              nextIds.map((id) => TASK_STAFF_OPTIONS.find((option) => option.id === id)?.name ?? ""),
            );
          }}
        />
      </div>

      <TextField label="Task Title" required placeholder="e.g. Fridge Temperature Check" error={errors.title?.message} {...register("title")} />

      <TextareaField label="Description" placeholder="Describe what needs to be done..." {...register("description")} />
    </>
  );
}
