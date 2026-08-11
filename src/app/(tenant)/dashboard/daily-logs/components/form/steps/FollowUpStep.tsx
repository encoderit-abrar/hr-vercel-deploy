import { Controller, useWatch } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextareaField from "@/components/shared/form/TextareaField";
import { FOLLOW_UP_PRIORITY_OPTIONS, STAFF_DIRECTORY } from "../../../data";
import StepHeading from "../StepHeading";
import SearchSelectField from "../SearchSelectField";
import type { StepProps } from "./ContextStep";
import FlagForAttentionFields from "./FlagForAttentionFields";

export default function FollowUpStep(props: StepProps) {
  const { control, register } = props;
  const followUpRequired = useWatch({ control, name: "followUpRequired" });

  const staffOptions = STAFF_DIRECTORY.map((staff) => ({
    id: staff.id,
    label: staff.name,
    sublabel: staff.role,
  }));

  return (
    <>
      <StepHeading
        title="Follow-up"
        description="Assign any tasks or required actions for the incoming shift."
      />

      <Controller
        name="followUpRequired"
        control={control}
        render={({ field }) => (
          <SwitchField
            label="Follow-up Required"
            description="Assign a responsible staff member for follow-up."
            checked={field.value}
            onCheckedChange={field.onChange}
            containerClassName="rounded-[10px] border border-border p-3.5"
            switchClassName="data-checked:bg-secondary"
          />
        )}
      />

      {followUpRequired && (
        <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
          <Controller
            name="assignedToStaff"
            control={control}
            render={({ field }) => (
              <SearchSelectField
                label="Assigned To Staff"
                value={field.value ?? ""}
                onChange={field.onChange}
                options={staffOptions}
                placeholder="Search staff…"
              />
            )}
          />
          <Controller
            name="priority"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Priority"
                options={FOLLOW_UP_PRIORITY_OPTIONS}
                value={field.value}
                onValueChange={field.onChange}
              />
            )}
          />
        </div>
      )}

      <TextareaField
        label="Task Notes"
        placeholder="Describe the follow-up task or action required…"
        {...register("taskNotes")}
      />

      <FlagForAttentionFields {...props} />
    </>
  );
}
