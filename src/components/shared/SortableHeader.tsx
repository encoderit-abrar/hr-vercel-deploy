"use client";

import ColumnSortIcon from "@/components/icons/ColumnSortIcon";
import { cn } from "@/lib/utils";
import { Column } from "@tanstack/react-table";
import { ReactNode } from "react";

type SortableHeaderProps<TData> = {
  column: Column<TData, unknown>;
  children: ReactNode;
  className?: string;
};

export default function SortableHeader<TData>({
  column,
  children,
  className,
}: SortableHeaderProps<TData>) {
  const isSorted = column.getIsSorted();

  return (
    <button
      type="button"
      onClick={column.getToggleSortingHandler()}
      className={cn(
        "flex cursor-pointer items-center gap-1.5 transition-colors hover:text-foreground",
        isSorted && "text-foreground",
        className,
      )}
    >
      {children}
      <ColumnSortIcon size={13} />
    </button>
  );
}
