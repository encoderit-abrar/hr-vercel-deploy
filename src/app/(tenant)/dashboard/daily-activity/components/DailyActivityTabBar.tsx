"use client";

import { Search } from "lucide-react";

import Card from "@/components/shared/Card";
import SelectField from "@/components/shared/form/SelectField";
import { Input } from "@/components/ui/input";
import {
  ACTIVITY_CLIENT_FILTER_OPTIONS,
  ACTIVITY_STAFF_FILTER_OPTIONS,
  ACTIVITY_STATUS_FILTER_OPTIONS,
  ACTIVITY_TYPE_FILTER_OPTIONS,
} from "../data";

const DATE_RANGE_OPTIONS = [
  { value: "all", label: "Date Range" },
  { value: "today", label: "Today" },
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
];

export interface DailyActivityTabBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  clientFilter: string;
  onClientFilterChange: (value: string) => void;
  staffFilter: string;
  onStaffFilterChange: (value: string) => void;
  typeFilter: string;
  onTypeFilterChange: (value: string) => void;
  dateRangeFilter: string;
  onDateRangeFilterChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
}

export default function DailyActivityTabBar({
  search,
  onSearchChange,
  clientFilter,
  onClientFilterChange,
  staffFilter,
  onStaffFilterChange,
  typeFilter,
  onTypeFilterChange,
  dateRangeFilter,
  onDateRangeFilterChange,
  statusFilter,
  onStatusFilterChange,
}: DailyActivityTabBarProps) {
  return (
    <Card padding="p-3" className="flex-row flex-wrap items-center gap-2.5">
      <div className="relative min-w-[220px] flex-1 items-center sm:flex">
        <Search size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search client, activity, staff…"
          className="h-[38px] w-full pl-9"
        />
      </div>
      <SelectField
        options={ACTIVITY_CLIENT_FILTER_OPTIONS}
        value={clientFilter}
        onValueChange={(v) => onClientFilterChange(v ?? "all")}
        containerClassName="w-[150px]"
        triggerClassName="h-[38px]"
      />
      <SelectField
        options={ACTIVITY_STAFF_FILTER_OPTIONS}
        value={staffFilter}
        onValueChange={(v) => onStaffFilterChange(v ?? "all")}
        containerClassName="w-[140px]"
        triggerClassName="h-[38px]"
      />
      <SelectField
        options={ACTIVITY_TYPE_FILTER_OPTIONS}
        value={typeFilter}
        onValueChange={(v) => onTypeFilterChange(v ?? "all")}
        containerClassName="w-[170px]"
        triggerClassName="h-[38px]"
      />
      <SelectField
        options={DATE_RANGE_OPTIONS}
        value={dateRangeFilter}
        onValueChange={(v) => onDateRangeFilterChange(v ?? "all")}
        containerClassName="w-[150px]"
        triggerClassName="h-[38px]"
      />
      <SelectField
        options={ACTIVITY_STATUS_FILTER_OPTIONS}
        value={statusFilter}
        onValueChange={(v) => onStatusFilterChange(v ?? "all")}
        containerClassName="w-[150px]"
        triggerClassName="h-[38px]"
      />
    </Card>
  );
}
