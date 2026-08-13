"use client";

import { Search } from "lucide-react";

import Card from "@/components/shared/Card";
import SelectField from "@/components/shared/form/SelectField";
import { Input } from "@/components/ui/input";
import {
  TASK_PRIORITY_FILTER_OPTIONS,
  TASK_RESIDENCE_FILTER_OPTIONS,
  TASK_STAFF_FILTER_OPTIONS,
  TASK_STATUS_FILTER_OPTIONS,
} from "../data";

export interface TasksTabBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  staffFilter: string;
  onStaffFilterChange: (value: string) => void;
  residenceFilter: string;
  onResidenceFilterChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  priorityFilter: string;
  onPriorityFilterChange: (value: string) => void;
  onClearFilters: () => void;
}

export default function TasksTabBar({
  search,
  onSearchChange,
  staffFilter,
  onStaffFilterChange,
  residenceFilter,
  onResidenceFilterChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  onClearFilters,
}: TasksTabBarProps) {
  return (
    <Card padding="p-3" className="flex-row flex-wrap items-center gap-2.5">
      <div className="relative min-w-[200px] flex-1 items-center sm:flex">
        <Search size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          className="h-[38px] w-full pl-9"
        />
      </div>
      <SelectField
        options={TASK_STAFF_FILTER_OPTIONS}
        value={staffFilter}
        onValueChange={(v) => onStaffFilterChange(v ?? "all")}
        containerClassName="w-[150px]"
        triggerClassName="h-[38px]"
      />
      <SelectField
        options={TASK_RESIDENCE_FILTER_OPTIONS}
        value={residenceFilter}
        onValueChange={(v) => onResidenceFilterChange(v ?? "all")}
        containerClassName="w-[160px]"
        triggerClassName="h-[38px]"
      />
      <SelectField
        options={TASK_STATUS_FILTER_OPTIONS}
        value={statusFilter}
        onValueChange={(v) => onStatusFilterChange(v ?? "all")}
        containerClassName="w-[150px]"
        triggerClassName="h-[38px]"
      />
      <SelectField
        options={TASK_PRIORITY_FILTER_OPTIONS}
        value={priorityFilter}
        onValueChange={(v) => onPriorityFilterChange(v ?? "all")}
        containerClassName="w-[150px]"
        triggerClassName="h-[38px]"
      />
      <button
        type="button"
        onClick={onClearFilters}
        className="shrink-0 font-outfit text-[12.5px] font-semibold text-secondary hover:underline"
      >
        Clear Filters
      </button>
    </Card>
  );
}
