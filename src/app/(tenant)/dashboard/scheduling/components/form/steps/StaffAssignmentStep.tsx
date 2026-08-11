"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useFieldArray, useWatch } from "react-hook-form";

import { STAFF_DIRECTORY } from "../../../data";
import { createEmptyAssignedStaff } from "../../../shiftFormSchema";
import StepHeading from "../StepHeading";
import AssignedStaffCard from "./AssignedStaffCard";
import type { StepProps } from "./ShiftInformationStep";

const ROLE_MATCH: Record<string, string> = {
  "Head Nurse (RN)": "Head Nurse (RN)",
  "LPN Nurse": "LPN Nurse",
  CNA: "CNA",
  Caregiver: "Caregiver",
  "Support Worker": "Support Worker",
};

export default function StaffAssignmentStep({ control, register }: StepProps) {
  const { fields, append, remove } = useFieldArray({ control, name: "assignedStaff" });
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const requiredRole = useWatch({ control, name: "requiredRole" });

  const assignedNames = useMemo(
    () => new Set(fields.map((field) => field.staffName)),
    [fields],
  );

  const results = useMemo(() => {
    if (!search.trim()) return [];
    const query = search.trim().toLowerCase();
    return STAFF_DIRECTORY.filter((staff) => {
      if (assignedNames.has(staff.name)) return false;
      const matchesQuery =
        staff.name.toLowerCase().includes(query) ||
        staff.role.toLowerCase().includes(query) ||
        staff.residence.toLowerCase().includes(query);
      const matchesRole = !requiredRole || staff.role === ROLE_MATCH[requiredRole];
      return matchesQuery && matchesRole;
    }).slice(0, 5);
  }, [search, assignedNames, requiredRole]);

  const addStaff = (staff: (typeof STAFF_DIRECTORY)[number]) => {
    const newEntry = createEmptyAssignedStaff({
      staffName: staff.name,
      role: staff.role,
      residence: staff.residence,
      initials: staff.initials,
      avatarColor: staff.avatarColor,
    });
    append(newEntry);
    setExpandedId(newEntry.id);
    setSearch("");
  };

  return (
    <>
      <StepHeading
        title="Staff Assignment"
        description="Assign staff members to this shift and configure each person's tasks, or leave it open for bidding."
      />

      <div className="flex flex-col gap-1.5">
        <label className="font-outfit text-[13px] font-medium text-foreground">
          Assign Staff
        </label>
        <div className="relative">
          <Search
            size={14}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search staff by name, role, or residence…"
            className="h-[42px] w-full rounded-[10px] border border-border bg-card pr-3.5 pl-9 font-outfit text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"
          />
        </div>
        <span className="font-outfit text-[12px] text-muted-foreground">
          Only staff matching the required role for this shift are shown.
        </span>

        {results.length > 0 && (
          <div className="flex flex-col gap-1 rounded-[10px] border border-border bg-card p-1.5">
            {results.map((staff) => (
              <button
                key={staff.id}
                type="button"
                onClick={() => addStaff(staff)}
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
      </div>

      <div className="flex flex-col gap-3">
        <span className="font-outfit text-[14px] font-semibold text-foreground">
          Assigned Staff ({fields.length})
        </span>

        {fields.length === 0 && (
          <div className="rounded-[10px] border border-dashed border-border p-6 text-center">
            <p className="font-outfit text-[13px] text-muted-foreground">
              No staff assigned yet. Search above to add someone, or leave this shift open in the
              next step.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-3">
          {fields.map((field, index) => (
            <AssignedStaffCard
              key={field.id}
              control={control}
              register={register}
              staff={field}
              staffIndex={index}
              expanded={expandedId === field.id}
              onToggleExpand={() =>
                setExpandedId((current) => (current === field.id ? null : field.id))
              }
              onRemove={() => remove(index)}
            />
          ))}
        </div>
      </div>
    </>
  );
}
