"use client";

import { Controller, useWatch } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import Tags from "@/components/shared/Tags";
import { COMPLIANCE_STAFF_OPTIONS, PRIORITY_OPTIONS } from "../../../complianceFormOptions";
import PersonPickerField from "../PersonPickerField";
import StepHeading from "../StepHeading";
import SuggestedImprovementCard from "../SuggestedImprovementCard";
import type { StepProps } from "./FindingDetailsStep";

export default function CorrectiveActionStep({ control, register, setValue }: StepProps) {
  const description = useWatch({ control, name: "correctiveActionDescription" }) ?? "";
  const assignedToName = useWatch({ control, name: "assignedToName" });
  const dueDate = useWatch({ control, name: "correctiveActionDueDate" });
  const priority = useWatch({ control, name: "priority" });

  return (
    <>
      <StepHeading title="Corrective Action Plan" description="Assign responsibility and define the remediation plan for this finding" />

      <TextareaField
        label="Corrective Action Description"
        required
        placeholder="Describe the remediation plan..."
        helperText={`${description.length} / 2000 characters`}
        {...register("correctiveActionDescription")}
      />

      <SuggestedImprovementCard
        onAddToPlan={(text) => setValue("correctiveActionDescription", description ? `${description}\n\n${text}` : text)}
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="assignedToId"
          control={control}
          render={({ field }) => (
            <PersonPickerField
              label="Assigned To"
              required
              options={COMPLIANCE_STAFF_OPTIONS}
              value={field.value}
              onSelect={(person) => {
                field.onChange(person?.id ?? "");
                setValue("assignedToName", person?.name ?? "");
              }}
            />
          )}
        />
        <TextField label="Due Date" required type="date" helperText="Within 5 working days of finding creation" {...register("correctiveActionDueDate")} />
        <Controller
          name="priority"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Priority"
              required
              placeholder="Select priority"
              options={PRIORITY_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
      </div>

      <Controller
        name="autoCreateTask"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Create Task Automatically"
            description="Generate a linked task in the assignee's queue when this finding is saved"
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
          />
        )}
      />

      <div className="flex flex-col gap-3 rounded-[16px] border border-border bg-card p-4">
        <div className="flex flex-col gap-0.5">
          <h3 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Corrective Action Preview</h3>
          <p className="font-outfit text-[12px] text-muted-foreground">How the task will appear once created</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex flex-col gap-0.5">
            <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">Task Owner</span>
            <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">{assignedToName || "—"}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">Due Date</span>
            <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">{dueDate || "—"}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">Priority</span>
            {priority ? <Tags variant="warning" size="sm" className="w-fit">{priority}</Tags> : <span className="font-outfit text-[13px] text-muted-foreground">—</span>}
          </div>
        </div>
      </div>
    </>
  );
}
