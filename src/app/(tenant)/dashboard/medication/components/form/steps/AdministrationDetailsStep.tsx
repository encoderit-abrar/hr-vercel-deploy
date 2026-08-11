"use client";

import { Controller } from "react-hook-form";

import SegmentedField from "@/components/shared/form/SegmentedField";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { MEDICATION_STAFF_DIRECTORY } from "../../../data";
import { ADMINISTRATION_STATUS_OPTIONS } from "../../../recordAdministrationFormSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./MedicationInformationStep";

const STAFF_SELECT_OPTIONS = MEDICATION_STAFF_DIRECTORY.map((staff) => ({
  value: staff.id,
  label: `${staff.name} · ${staff.role}`,
}));

const WITNESS_SELECT_OPTIONS = [
  { value: "none", label: "No witness" },
  ...MEDICATION_STAFF_DIRECTORY.map((staff) => ({ value: staff.name, label: staff.name })),
];

export default function AdministrationDetailsStep({ control, register, errors, setValue }: StepProps) {
  return (
    <>
      <StepHeading
        title="Administration Details"
        description="Log the outcome, time given, and who administered."
      />

      <Controller
        name="administrationStatus"
        control={control}
        render={({ field }) => (
          <SegmentedField
            label="Administration Status"
            required
            options={ADMINISTRATION_STATUS_OPTIONS}
            value={field.value}
            onChange={field.onChange}
            error={errors.administrationStatus?.message}
          />
        )}
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Actual Administration Time"
          type="time"
          required
          error={errors.actualTime?.message}
          {...register("actualTime")}
        />
        <Controller
          name="witness"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Witness (optional)"
              placeholder="Select witness…"
              options={WITNESS_SELECT_OPTIONS}
              value={field.value || "none"}
              onValueChange={(value) => field.onChange(value === "none" ? "" : value)}
            />
          )}
        />
      </div>

      <Controller
        name="administeredById"
        control={control}
        render={({ field }) => (
          <SelectField
            label="Administered By"
            required
            placeholder="Select staff member"
            options={STAFF_SELECT_OPTIONS}
            value={field.value}
            onValueChange={(value) => {
              field.onChange(value);
              const staff = MEDICATION_STAFF_DIRECTORY.find((entry) => entry.id === value);
              if (staff) {
                setValue("administeredByName", staff.name);
                setValue("administeredByRole", staff.role);
                setValue("administeredByInitials", staff.initials);
              }
            }}
            error={errors.administeredByName?.message}
          />
        )}
      />

      <TextareaField
        label="Clinical Notes"
        placeholder="Dose administered with breakfast. Resident tolerated well, no adverse reaction observed."
        {...register("clinicalNotes")}
      />
    </>
  );
}
