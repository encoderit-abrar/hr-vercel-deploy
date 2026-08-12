"use client";

import { Search, SlidersHorizontal } from "lucide-react";

import Card from "@/components/shared/Card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { APPOINTMENT_TABS, type AppointmentTabId } from "../data";

export interface AppointmentsTabBarProps {
  value: AppointmentTabId;
  onValueChange: (value: AppointmentTabId) => void;
  search: string;
  onSearchChange: (value: string) => void;
  onOpenFilters: () => void;
}

export default function AppointmentsTabBar({
  value,
  onValueChange,
  search,
  onSearchChange,
  onOpenFilters,
}: AppointmentsTabBarProps) {
  return (
    <Card padding="p-2" className="flex-row flex-wrap items-center gap-3 sm:flex-nowrap">
      <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
        {APPOINTMENT_TABS.map((tab) => {
          const isActive = tab.id === value;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onValueChange(tab.id)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-[9px] px-3.5 py-2 font-outfit text-[13px] font-medium whitespace-nowrap transition-colors",
                isActive
                  ? "bg-warning-bg text-primary-navy-dark"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {tab.label}
              {tab.badge !== undefined && (
                <span
                  className={cn(
                    "flex min-w-[18px] items-center justify-center rounded-full px-1.5 py-0.5 font-outfit text-[11px] font-semibold",
                    isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                  )}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="relative w-full shrink-0 sm:w-[230px]">
        <Search size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search requests..."
          className="h-[38px] pl-9"
        />
      </div>

      <button
        type="button"
        onClick={onOpenFilters}
        className="flex h-[38px] shrink-0 items-center gap-2 rounded-[8px] border border-border px-3.5 font-outfit text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <SlidersHorizontal size={14} />
        Filters
      </button>
    </Card>
  );
}
