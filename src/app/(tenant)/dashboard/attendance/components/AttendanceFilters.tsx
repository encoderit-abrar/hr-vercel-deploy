"use client";

import { RotateCcw } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RESIDENCE_OPTIONS, STAFF_TYPE_OPTIONS } from "../data";
import AttendanceDateRangeNav from "./AttendanceDateRangeNav";

export interface AttendanceFilterValues {
  residence: string;
  staffType: string;
  gpsVerifiedOnly: boolean;
  lateOnly: boolean;
}

export const EMPTY_ATTENDANCE_FILTERS: AttendanceFilterValues = {
  residence: "all",
  staffType: "all",
  gpsVerifiedOnly: false,
  lateOnly: false,
};

export interface AttendanceFiltersProps {
  value: AttendanceFilterValues;
  onChange: (value: AttendanceFilterValues) => void;
  rangeLabel: string;
  rangeStart: Date;
  onSelectDate: (date: Date) => void;
  onPrevRange: () => void;
  onNextRange: () => void;
}

export default function AttendanceFilters({
  value,
  onChange,
  rangeLabel,
  rangeStart,
  onSelectDate,
  onPrevRange,
  onNextRange,
}: AttendanceFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AttendanceDateRangeNav
        label={rangeLabel}
        rangeStart={rangeStart}
        onSelectDate={onSelectDate}
        onPrev={onPrevRange}
        onNext={onNextRange}
      />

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
        items={STAFF_TYPE_OPTIONS}
        value={value.staffType}
        onValueChange={(v) => onChange({ ...value, staffType: v ?? "all" })}
      >
        <SelectTrigger className="h-10 min-w-[130px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {STAFF_TYPE_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <label className="flex h-10 items-center gap-2 rounded-[9px] border border-border bg-card px-3">
        <Checkbox
          checked={value.gpsVerifiedOnly}
          onCheckedChange={(checked) =>
            onChange({ ...value, gpsVerifiedOnly: checked === true })
          }
        />
        <span className="font-outfit text-[12.5px] font-medium text-foreground">
          GPS Verified
        </span>
      </label>

      <label className="flex h-10 items-center gap-2 rounded-[9px] border border-border bg-card px-3">
        <Checkbox
          checked={value.lateOnly}
          onCheckedChange={(checked) => onChange({ ...value, lateOnly: checked === true })}
        />
        <span className="font-outfit text-[12.5px] font-medium text-foreground">
          Late Only
        </span>
      </label>

      <button
        type="button"
        onClick={() => onChange(EMPTY_ATTENDANCE_FILTERS)}
        aria-label="Reset filters"
        title="Reset filters"
        className="flex size-10 shrink-0 items-center justify-center rounded-[9px] border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <RotateCcw size={15} />
      </button>
    </div>
  );
}
