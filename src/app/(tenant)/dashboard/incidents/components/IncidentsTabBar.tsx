"use client";

import { Search, SlidersHorizontal } from "lucide-react";

import Card from "@/components/shared/Card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { INCIDENT_TABS, type IncidentTabId } from "../data";

export interface IncidentsTabBarProps {
  value: IncidentTabId;
  onValueChange: (value: IncidentTabId) => void;
  search: string;
  onSearchChange: (value: string) => void;
  onOpenFilters: () => void;
}

export default function IncidentsTabBar({
  value,
  onValueChange,
  search,
  onSearchChange,
  onOpenFilters,
}: IncidentsTabBarProps) {
  return (
    <Card padding="p-2" className="flex-row flex-wrap items-center gap-3 sm:flex-nowrap">
      <div className="flex shrink-0 items-center gap-1 rounded-[10px] bg-muted/40 p-1">
        {INCIDENT_TABS.map((tab) => {
          const isActive = tab.id === value;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onValueChange(tab.id)}
              className={cn(
                "shrink-0 rounded-[8px] px-3.5 py-2 font-outfit text-[13px] font-medium whitespace-nowrap transition-colors",
                isActive
                  ? "bg-card text-primary-navy-dark shadow-[0px_1px_2px_0px_rgba(16,42,67,0.08)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="relative min-w-0 flex-1 items-center sm:flex">
        <Search size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search incident, client, or residence..."
          className="h-[38px] w-full pl-9"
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
