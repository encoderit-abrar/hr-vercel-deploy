"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useMemo, useState } from "react";

import FilterableTable from "@/components/shared/FilterableTable";
import Tags from "@/components/shared/Tags";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import type { ScheduleEntry, ShiftStatus } from "../data";

const STATUS_VARIANT: Record<ShiftStatus, "success" | "danger" | "warning"> = {
  "On Shift": "success",
  Open: "danger",
  "On Leave": "warning",
};

const COLUMNS: ColumnDef<ScheduleEntry>[] = [
  {
    accessorKey: "staffName",
    header: "Staff",
    cell: ({ row }) => (
      <div className="flex items-center gap-3">
        <span
          className="flex size-9 shrink-0 items-center justify-center rounded-full font-outfit text-[12px] font-semibold text-white"
          style={{ backgroundColor: row.original.avatarColor }}
        >
          {row.original.initials}
        </span>
        <div className="flex flex-col">
          <span className="font-semibold text-primary-navy-dark">
            {row.original.staffName}
          </span>
          <span className="text-xs text-info">{row.original.role}</span>
        </div>
      </div>
    ),
    enableHiding: false,
  },
  {
    accessorKey: "residence",
    header: "Residence",
    cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ getValue }) => (
      <span className="text-foreground">
        {new Date(getValue<string>()).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </span>
    ),
  },
  {
    id: "time",
    header: "Time",
    cell: ({ row }) => (
      <span className="text-foreground">
        {row.original.startTime} – {row.original.endTime}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue<ShiftStatus>();
      return (
        <Tags variant={STATUS_VARIANT[status]} size="sm">
          {status.toUpperCase()}
        </Tags>
      );
    },
  },
];

export default function ScheduleListView({ data }: { data: ScheduleEntry[] }) {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    if (!query) return data;
    return data.filter(
      (entry) =>
        entry.staffName.toLowerCase().includes(query) ||
        entry.role.toLowerCase().includes(query) ||
        entry.residence.toLowerCase().includes(query),
    );
  }, [data, debouncedSearch]);

  return (
    <FilterableTable
      columns={COLUMNS}
      data={filteredData}
      headerVariant="plain"
      shadow={false}
      search={{
        value: searchInput,
        onChange: setSearchInput,
        placeholder: "Search staff, role, residence...",
      }}
    />
  );
}
