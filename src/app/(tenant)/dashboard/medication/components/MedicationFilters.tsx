"use client";

import { SlidersHorizontal } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MEDICATION_TYPE_OPTIONS,
  RESIDENCE_OPTIONS,
  RESIDENT_OPTIONS,
  STATUS_OPTIONS,
} from "../data";

export interface MedicationFilterValues {
  residence: string;
  resident: string;
  medicationType: string;
  status: string;
}

export const EMPTY_MEDICATION_FILTERS: MedicationFilterValues = {
  residence: "all",
  resident: "all",
  medicationType: "all",
  status: "all",
};

export interface MedicationFiltersProps {
  value: MedicationFilterValues;
  onChange: (value: MedicationFilterValues) => void;
}

export default function MedicationFilters({ value, onChange }: MedicationFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Select
        items={RESIDENCE_OPTIONS}
        value={value.residence}
        onValueChange={(v) => onChange({ ...value, residence: v ?? "all" })}
      >
        <SelectTrigger className="h-10 min-w-[160px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {RESIDENCE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        items={RESIDENT_OPTIONS}
        value={value.resident}
        onValueChange={(v) => onChange({ ...value, resident: v ?? "all" })}
      >
        <SelectTrigger className="h-10 min-w-[150px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {RESIDENT_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        items={MEDICATION_TYPE_OPTIONS}
        value={value.medicationType}
        onValueChange={(v) => onChange({ ...value, medicationType: v ?? "all" })}
      >
        <SelectTrigger className="h-10 min-w-[150px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {MEDICATION_TYPE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        items={STATUS_OPTIONS}
        value={value.status}
        onValueChange={(v) => onChange({ ...value, status: v ?? "all" })}
      >
        <SelectTrigger className="h-10 min-w-[130px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {STATUS_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <button
        type="button"
        onClick={() => onChange(EMPTY_MEDICATION_FILTERS)}
        className="flex h-10 items-center gap-1.5 rounded-[9px] border border-border bg-card px-3 font-outfit text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <SlidersHorizontal size={14} />
        Filters
      </button>
    </div>
  );
}
