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

import SelectField from "@/components/shared/form/SelectField";
import { RESIDENCE_OPTIONS, SHIFT_OPTIONS, STAFF_DIRECTORY } from "../../../data";
import type { ManualEntryFormValues } from "../../../manualEntryFormSchema";
import StepHeading from "../StepHeading";

export interface StepProps {
  control: Control<ManualEntryFormValues>;
  register: UseFormRegister<ManualEntryFormValues>;
  errors: FieldErrors<ManualEntryFormValues>;
  setValue: UseFormSetValue<ManualEntryFormValues>;
}

const RESIDENCE_SELECT_OPTIONS = RESIDENCE_OPTIONS.filter((option) => option.value !== "all");

export default function AttendanceDetailsStep({ control, errors, setValue }: StepProps) {
  const [search, setSearch] = useState("");
  const staffName = useWatch({ control, name: "staffName" });
  const staffRole = useWatch({ control, name: "staffRole" });
  const staffId = useWatch({ control, name: "staffId" });
  const staffInitials = useWatch({ control, name: "staffInitials" });
  const staffAvatarColor = useWatch({ control, name: "staffAvatarColor" });
  const residence = useWatch({ control, name: "residence" });

  const results = search.trim()
    ? STAFF_DIRECTORY.filter((staff) =>
        `${staff.name} ${staff.role} ${staff.residence}`
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ).slice(0, 5)
    : [];

  const selectStaff = (staff: (typeof STAFF_DIRECTORY)[number]) => {
    setValue("staffName", staff.name);
    setValue("staffId", staff.id);
    setValue("staffRole", staff.role);
    setValue("staffInitials", staff.initials);
    setValue("staffAvatarColor", staff.avatarColor);
    setValue("residence", staff.residence);
    setSearch("");
  };

  return (
    <>
      <StepHeading
        title="Attendance Details"
        description="Select the staff member, residence and shift you are correcting."
      />

      <div className="flex flex-col gap-1.5">
        <label className="font-outfit text-[13px] font-medium text-foreground">
          Staff <span className="text-destructive">*</span>
        </label>

        {staffName ? (
          <div className="flex items-center gap-3 rounded-[12px] border border-border bg-table-header-bg p-3.5">
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-full font-outfit text-[12px] font-semibold text-white"
              style={{ backgroundColor: staffAvatarColor || "#5C6B80" }}
            >
              {staffInitials}
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="flex items-center gap-1.5 font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
                {staffName}
                {staffRole && (
                  <span className="rounded-full bg-secondary/10 px-2 py-0.5 font-outfit text-[10.5px] font-semibold text-secondary">
                    {staffRole}
                  </span>
                )}
              </span>
              <span className="font-outfit text-[12px] text-muted-foreground">
                Employee ID {staffId} · {residence}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setValue("staffName", "");
                setValue("staffId", "");
                setValue("staffRole", "");
                setValue("staffInitials", "");
                setValue("staffAvatarColor", "");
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
                placeholder="Search staff..."
                className="h-[42px] w-full rounded-[10px] border border-border bg-card pr-3.5 pl-9 font-outfit text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"
              />
            </div>
            <span className="font-outfit text-[12px] text-muted-foreground">
              Start typing to search active staff across all residences.
            </span>
            {results.length > 0 && (
              <div className="flex flex-col gap-1 rounded-[10px] border border-border bg-card p-1.5">
                {results.map((staff) => (
                  <button
                    key={staff.id}
                    type="button"
                    onClick={() => selectStaff(staff)}
                    className="flex items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-left transition-colors hover:bg-muted"
                  >
                    <span
                      className="flex size-7 shrink-0 items-center justify-center rounded-full font-outfit text-[11px] font-semibold text-white"
                      style={{ backgroundColor: staff.avatarColor }}
                    >
                      {staff.initials}
                    </span>
                    <span className="flex flex-col">
                      <span className="font-outfit text-[13px] font-medium text-foreground">
                        {staff.name}
                      </span>
                      <span className="font-outfit text-[11.5px] text-muted-foreground">
                        {staff.role} · {staff.residence}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            )}
            {errors.staffName && (
              <span className="font-outfit text-[12.5px] text-critical">
                {errors.staffName.message}
              </span>
            )}
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="residence"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Residence"
              placeholder="Select residence"
              options={RESIDENCE_SELECT_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.residence?.message}
            />
          )}
        />
        <Controller
          name="shift"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Shift"
              required
              placeholder="Select shift"
              options={SHIFT_OPTIONS}
              value={field.value}
              onValueChange={(value) => {
                field.onChange(value);
                const preset = SHIFT_OPTIONS.find((option) => option.value === value);
                if (preset) {
                  setValue("shiftStart", preset.start);
                  setValue("shiftEnd", preset.end);
                }
              }}
              error={errors.shift?.message}
            />
          )}
        />
      </div>
    </>
  );
}
