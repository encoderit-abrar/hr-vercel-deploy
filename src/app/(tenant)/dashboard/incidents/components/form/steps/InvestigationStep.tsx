"use client";

import { Controller, useWatch } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { INCIDENT_STAFF_OPTIONS, INVESTIGATION_STATUS_OPTIONS } from "../../../incidentFormOptions";
import PersonPickerField from "../PersonPickerField";
import StepHeading from "../StepHeading";
import type { StepProps } from "./IncidentDetailsStep";

export default function InvestigationStep({ control, register, setValue }: StepProps) {
  const followUpRequired = useWatch({ control, name: "followUpRequired" });
  const debriefCompleted = useWatch({ control, name: "debriefCompleted" });

  return (
    <>
      <StepHeading title="Investigation" description="Document the investigation, root cause and any corrective follow-up." />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="investigationStatus"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Investigation Status"
              options={INVESTIGATION_STATUS_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <Controller
          name="investigatorId"
          control={control}
          render={({ field }) => (
            <PersonPickerField
              label="Investigator"
              options={INCIDENT_STAFF_OPTIONS}
              value={field.value}
              onSelect={(person) => {
                field.onChange(person?.id ?? "");
                setValue("investigatorName", person?.name ?? "");
              }}
            />
          )}
        />
      </div>

      <TextareaField
        label="Investigation Notes"
        placeholder="Summarise the investigation process and interviews..."
        {...register("investigationNotes")}
      />

      <TextareaField
        label="Corrective Action"
        placeholder="Describe corrective measures to prevent recurrence..."
        {...register("correctiveAction")}
      />

      <div className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-4">
        <Controller
          name="followUpRequired"
          control={control}
          render={({ field }) => (
            <SwitchField
              label="Follow-up Required"
              description="Schedule a follow-up review for this incident"
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
        {followUpRequired && (
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
            <TextField label="Follow-up Due Date" type="date" {...register("followUpDueDate")} />
            <Controller
              name="assignedToId"
              control={control}
              render={({ field }) => (
                <PersonPickerField
                  label="Assigned To"
                  options={INCIDENT_STAFF_OPTIONS}
                  value={field.value}
                  onSelect={(person) => {
                    field.onChange(person?.id ?? "");
                    setValue("assignedToName", person?.name ?? "");
                  }}
                />
              )}
            />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Debrief</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">(optional)</span>
        </div>
        <Controller
          name="debriefCompleted"
          control={control}
          render={({ field }) => (
            <SwitchField
              label="Debrief Completed with Child?"
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
        {debriefCompleted && (
          <>
            <TextareaField label="Debrief Details" placeholder="Provide details of the debrief." {...register("debriefDetails")} />
            <Controller
              name="childInformedOfRights"
              control={control}
              render={({ field }) => (
                <SwitchField
                  label="Child Informed of Rights, Grievance Procedures & OCYA Access?"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
          </>
        )}
      </div>
    </>
  );
}
