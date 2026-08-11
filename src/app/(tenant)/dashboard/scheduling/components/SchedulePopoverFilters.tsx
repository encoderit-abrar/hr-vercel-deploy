"use client";

import { useState } from "react";

import FilterIcon from "@/components/icons/FilterIcon";
import SelectField from "@/components/shared/form/SelectField";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { RESIDENCES } from "../data";

export interface ScheduleFilterValues {
  residence: string;
  role: string;
  status: string;
}

export const EMPTY_SCHEDULE_FILTERS: ScheduleFilterValues = {
  residence: "all",
  role: "all",
  status: "all",
};

const RESIDENCE_OPTIONS = [
  { value: "all", label: "All Residences" },
  ...RESIDENCES.map((r) => ({ value: r.name, label: r.name })),
];

const ROLE_OPTIONS = [
  { value: "all", label: "All Roles" },
  { value: "Head Nurse (RN)", label: "Head Nurse (RN)" },
  { value: "LPN Nurse", label: "LPN Nurse" },
  { value: "CNA", label: "CNA" },
  { value: "Caregiver", label: "Caregiver" },
  { value: "Support Worker", label: "Support Worker" },
];

const STATUS_OPTIONS = [
  { value: "all", label: "Any Status" },
  { value: "On Shift", label: "On Shift" },
  { value: "Open", label: "Open" },
  { value: "On Leave", label: "On Leave" },
];

export interface SchedulePopoverFiltersProps {
  value: ScheduleFilterValues;
  onChange: (value: ScheduleFilterValues) => void;
}

export default function SchedulePopoverFilters({
  value,
  onChange,
}: SchedulePopoverFiltersProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value);

  const isActive =
    value.residence !== "all" || value.role !== "all" || value.status !== "all";

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setDraft(value);
      }}
    >
      <PopoverTrigger
        className="flex h-9 items-center gap-1.5 rounded-[9px] border border-border bg-card px-3 font-outfit text-[13px] font-medium text-foreground transition-colors hover:bg-muted/50 data-[active=true]:border-secondary data-[active=true]:text-secondary"
        data-active={isActive}
      >
        <FilterIcon size={14} />
        Filters
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[280px] gap-3.5 p-3.5">
        <SelectField
          label="Residence"
          options={RESIDENCE_OPTIONS}
          value={draft.residence}
          onValueChange={(v) => setDraft((prev) => ({ ...prev, residence: v }))}
        />
        <SelectField
          label="Role"
          options={ROLE_OPTIONS}
          value={draft.role}
          onValueChange={(v) => setDraft((prev) => ({ ...prev, role: v }))}
        />
        <SelectField
          label="Shift Status"
          options={STATUS_OPTIONS}
          value={draft.status}
          onValueChange={(v) => setDraft((prev) => ({ ...prev, status: v }))}
        />
        <div className="flex items-center justify-end gap-2 pt-1">
          <Button
            type="button"
            variant="admin-outline"
            size="sm"
            onClick={() => {
              setDraft(EMPTY_SCHEDULE_FILTERS);
              onChange(EMPTY_SCHEDULE_FILTERS);
            }}
          >
            Clear
          </Button>
          <Button
            type="button"
            variant="admin"
            size="sm"
            onClick={() => {
              onChange(draft);
              setOpen(false);
            }}
          >
            Apply
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
