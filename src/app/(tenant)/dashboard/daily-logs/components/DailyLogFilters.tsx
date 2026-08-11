"use client";

import { SlidersHorizontal } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RESIDENCE_OPTIONS, SHIFT_OPTIONS, STATUS_OPTIONS } from "../data";

export interface DailyLogFilterValues {
  residence: string;
  shift: string;
  status: string;
  dateRange: string;
}

export const EMPTY_DAILY_LOG_FILTERS: DailyLogFilterValues = {
  residence: "all",
  shift: "all",
  status: "all",
  dateRange: "today",
};

const DATE_RANGE_OPTIONS = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "week", label: "This Week" },
  { value: "all", label: "All Dates" },
];

export interface DailyLogFiltersProps {
  value: DailyLogFilterValues;
  onChange: (value: DailyLogFilterValues) => void;
}

export default function DailyLogFilters({ value, onChange }: DailyLogFiltersProps) {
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
        items={SHIFT_OPTIONS}
        value={value.shift}
        onValueChange={(v) => onChange({ ...value, shift: v ?? "all" })}
      >
        <SelectTrigger className="h-10 min-w-[130px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {SHIFT_OPTIONS.map((option) => (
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

      <Select
        items={DATE_RANGE_OPTIONS}
        value={value.dateRange}
        onValueChange={(v) => onChange({ ...value, dateRange: v ?? "today" })}
      >
        <SelectTrigger className="h-10 min-w-[120px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {DATE_RANGE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <button
        type="button"
        onClick={() => onChange(EMPTY_DAILY_LOG_FILTERS)}
        className="flex h-10 items-center gap-1.5 rounded-[9px] border border-border bg-card px-3 font-outfit text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <SlidersHorizontal size={14} />
        Filters
      </button>
    </div>
  );
}
