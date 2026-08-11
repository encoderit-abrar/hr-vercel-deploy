import { Controller, useWatch, type Control, type FieldErrors, type UseFormRegister, type UseFormSetValue } from "react-hook-form";

import MultiSelectChips from "@/components/shared/form/MultiSelectChips";
import SelectField from "@/components/shared/form/SelectField";
import {
  CLIENT_DIRECTORY,
  RESIDENCE_OPTIONS,
  SHIFT_SELECT_OPTIONS,
  SHIFT_TRANSITION_OPTIONS,
  STAFF_DIRECTORY,
} from "../../../data";
import type { LogEntryFormValues } from "../../../logEntryFormSchema";
import SearchSelectField from "../SearchSelectField";
import StepHeading from "../StepHeading";

const RESIDENCE_SELECT_OPTIONS = RESIDENCE_OPTIONS.filter((option) => option.value !== "all");

export interface StepProps {
  control: Control<LogEntryFormValues>;
  register: UseFormRegister<LogEntryFormValues>;
  errors: FieldErrors<LogEntryFormValues>;
  setValue: UseFormSetValue<LogEntryFormValues>;
}

export default function ContextStep({ control, errors }: StepProps) {
  const recordType = useWatch({ control, name: "recordType" });
  const isDailyLog = recordType === "Daily Log";

  const clientOptions = CLIENT_DIRECTORY.map((client) => ({
    id: client.id,
    label: client.name,
    sublabel: client.residence,
  }));
  const staffOptions = STAFF_DIRECTORY.map((staff) => ({
    id: staff.id,
    label: staff.name,
    sublabel: staff.role,
  }));

  return (
    <>
      <StepHeading
        title="Context"
        description={
          isDailyLog
            ? "Identify the residence, client, shift and staff for this log."
            : "Identify the residence, outgoing staff and receiving shift."
        }
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="residence"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Residence"
              required
              placeholder="Select residence"
              options={RESIDENCE_SELECT_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.residence?.message}
            />
          )}
        />

        {isDailyLog ? (
          <>
            <Controller
              name="client"
              control={control}
              render={({ field }) => (
                <SearchSelectField
                  label="Client"
                  required
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  options={clientOptions}
                  placeholder="Search client…"
                  helperText="Client must belong to the selected residence."
                  error={errors.client?.message}
                />
              )}
            />
            <Controller
              name="shift"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Shift"
                  placeholder="Select shift"
                  options={SHIFT_SELECT_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />
            <Controller
              name="staff"
              control={control}
              render={({ field }) => (
                <SearchSelectField
                  label="Staff"
                  required
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  options={staffOptions}
                  placeholder="Search staff…"
                  error={errors.staff?.message}
                />
              )}
            />
          </>
        ) : (
          <>
            <Controller
              name="fromStaff"
              control={control}
              render={({ field }) => (
                <SearchSelectField
                  label="From Staff"
                  required
                  value={field.value ?? ""}
                  onChange={field.onChange}
                  options={staffOptions}
                  placeholder="Search staff…"
                  error={errors.fromStaff?.message}
                />
              )}
            />
            <Controller
              name="toShift"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="To Shift"
                  placeholder="Select shift transition"
                  options={SHIFT_TRANSITION_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />
            <Controller
              name="relatedClients"
              control={control}
              render={({ field }) => (
                <MultiSelectChips
                  label="Related Clients"
                  helperText="Select all clients this handover concerns."
                  options={clientOptions.map((c) => ({ value: c.label, label: c.label }))}
                  value={field.value}
                  onChange={field.onChange}
                  containerClassName="sm:col-span-2"
                />
              )}
            />
          </>
        )}
      </div>
    </>
  );
}
