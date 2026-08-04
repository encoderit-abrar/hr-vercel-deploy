"use client";

import FilterIcon from "@/components/icons/FilterIcon";
import SearchIcon from "@/components/icons/SearchIcon";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Columns3 } from "lucide-react";
import { ReactNode } from "react";

type TableToolbarProps = {
  search?: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
  };
  children?: ReactNode;
  onOpenFilters?: () => void;
  onClearFilters?: () => void;
  onColumnsClick?: () => void;
  className?: string;
};

export default function TableToolbar({
  search,
  children,
  onOpenFilters,
  onClearFilters,
  onColumnsClick,
  className,
}: TableToolbarProps) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-2.5", className)}
    >
      {search && (
        <div className="relative min-w-[220px] flex-1">
          <SearchIcon
            size={14}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-info"
          />
          <Input
            type="text"
            value={search.value}
            onChange={(e) => search.onChange(e.target.value)}
            placeholder={search.placeholder ?? "Search..."}
            className="h-9 pl-9"
          />
        </div>
      )}

      {children}

      {(onOpenFilters || onClearFilters || onColumnsClick) && (
        <div className="ml-auto flex items-center gap-2.5">
          {onColumnsClick && (
            <button
              type="button"
              onClick={onColumnsClick}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Columns3 size={14} />
              Columns
            </button>
          )}
          {onOpenFilters && (
            <button
              type="button"
              onClick={onOpenFilters}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <FilterIcon size={14} />
              Filters
            </button>
          )}
          {onClearFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="h-9 rounded-lg px-3 text-sm font-medium text-info transition-colors hover:text-primary"
            >
              Clear filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
