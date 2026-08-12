"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import {
  Controller,
  useWatch,
  type Control,
  type FieldErrors,
  type UseFormRegister,
  type UseFormSetValue,
} from "react-hook-form";

import SegmentedField from "@/components/shared/form/SegmentedField";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import { RESIDENCE_OPTIONS, RESIDENT_DIRECTORY } from "../../../data";
import {
  MEDICATION_TYPE_FIELD_OPTIONS,
  ROUTE_FIELD_OPTIONS,
  type RecordAdministrationFormValues,
} from "../../../recordAdministrationFormSchema";
import StepHeading from "../StepHeading";

export interface StepProps {
  control: Control<RecordAdministrationFormValues>;
  register: UseFormRegister<RecordAdministrationFormValues>;
  errors: FieldErrors<RecordAdministrationFormValues>;
  setValue: UseFormSetValue<RecordAdministrationFormValues>;
}

const RESIDENCE_SELECT_OPTIONS = RESIDENCE_OPTIONS.filter(
  (option) => option.value !== "all",
);

const RECORD_TYPE_OPTIONS = [
  { value: "MAR", label: "Scheduled (MAR)" },
  { value: "PRN", label: "As-Needed (PRN)" },
];

export default function MedicationInformationStep({
  control,
  register,
  errors,
  setValue,
}: StepProps) {
  const [search, setSearch] = useState("");
  const recordType = useWatch({ control, name: "recordType" });
  const residentName = useWatch({ control, name: "residentName" });
  const residentRoom = useWatch({ control, name: "residentRoom" });
  const residentInitials = useWatch({ control, name: "residentInitials" });
  const residentAvatarColor = useWatch({
    control,
    name: "residentAvatarColor",
  });
  const residence = useWatch({ control, name: "residence" });

  const isPrn = recordType === "PRN";

  const results = search.trim()
    ? RESIDENT_DIRECTORY.filter((resident) =>
        `${resident.name} ${resident.residence}`
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ).slice(0, 5)
    : [];

  const selectResident = (resident: (typeof RESIDENT_DIRECTORY)[number]) => {
    setValue("residentId", resident.id);
    setValue("residentName", resident.name);
    setValue("residentInitials", resident.initials);
    setValue("residentAvatarColor", resident.avatarColor);
    setValue("residentRoom", resident.room);
    setValue("prescriber", resident.prescriber);
    setValue("residence", resident.residence);
    setSearch("");
  };

  return (
    <>
      <StepHeading
        title="Medication Information"
        description="Confirm the resident, medication, and scheduled dose."
      />

      <Controller
        name="recordType"
        control={control}
        render={({ field }) => (
          <SegmentedField
            label="Record Type"
            options={RECORD_TYPE_OPTIONS}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <div className="flex flex-col gap-1.5">
        <label className="font-outfit text-[13px] font-medium text-foreground">
          Resident Name <span className="text-destructive">*</span>
        </label>

        {residentName ? (
          <div className="flex items-center gap-3 rounded-[12px] border border-border bg-table-header-bg p-3.5">
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-full font-outfit text-[12px] font-semibold text-white"
              style={{ backgroundColor: residentAvatarColor || "#5C6B80" }}
            >
              {residentInitials}
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
                {residentName}
              </span>
              <span className="font-outfit text-[12px] text-muted-foreground">
                {residence} {residentRoom && `· ${residentRoom}`}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setValue("residentId", "");
                setValue("residentName", "");
                setValue("residentInitials", "");
                setValue("residentAvatarColor", "");
                setValue("residentRoom", "");
                setValue("prescriber", "");
              }}
              className="shrink-0 font-outfit text-[12.5px] font-semibold text-secondary hover:underline"
            >
              Change
            </button>
          </div>
        ) : (
          <>
            <div className="relative">
              <Search
                size={14}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search resident..."
                className="h-[42px] w-full rounded-[10px] border border-border bg-card pr-3.5 pl-9 font-outfit text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"
              />
            </div>
            {results.length > 0 && (
              <div className="flex flex-col gap-1 rounded-[10px] border border-border bg-card p-1.5">
                {results.map((resident) => (
                  <button
                    key={resident.id}
                    type="button"
                    onClick={() => selectResident(resident)}
                    className="flex items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-left transition-colors hover:bg-muted"
                  >
                    <span
                      className="flex size-7 shrink-0 items-center justify-center rounded-full font-outfit text-[11px] font-semibold text-white"
                      style={{ backgroundColor: resident.avatarColor }}
                    >
                      {resident.initials}
                    </span>
                    <span className="flex flex-col">
                      <span className="font-outfit text-[13px] font-medium text-foreground">
                        {resident.name}
                      </span>
                      <span className="font-outfit text-[11.5px] text-muted-foreground">
                        {resident.residence} · {resident.room}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            )}
            {errors.residentName && (
              <span className="font-outfit text-[12.5px] text-critical">
                {errors.residentName.message}
              </span>
            )}
          </>
        )}
      </div>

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

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Medication Name"
          required
          placeholder="e.g. Metformin"
          error={errors.medication?.message}
          {...register("medication")}
        />
        <TextField
          label="Dosage"
          required
          placeholder="e.g. 500 mg"
          error={errors.dosage?.message}
          {...register("dosage")}
        />
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-1">
        <Controller
          name="medicationType"
          control={control}
          render={({ field }) => (
            <SegmentedField
              label="Medication Type"
              options={MEDICATION_TYPE_FIELD_OPTIONS}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        <Controller
          name="route"
          control={control}
          render={({ field }) => (
            <SegmentedField
              label="Route"
              options={ROUTE_FIELD_OPTIONS}
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Scheduled Time"
          type="time"
          required={!isPrn}
          helperText={
            isPrn ? "Optional for as-needed (PRN) records." : undefined
          }
          error={errors.scheduledTime?.message}
          {...register("scheduledTime")}
        />
        <TextField
          label="Administration Date"
          type="date"
          required={!isPrn}
          helperText={
            isPrn ? "Optional for as-needed (PRN) records." : undefined
          }
          error={errors.administrationDate?.message}
          {...register("administrationDate")}
        />
      </div>
    </>
  );
}
