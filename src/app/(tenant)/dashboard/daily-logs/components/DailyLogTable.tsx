"use client";

import { ColumnDef } from "@tanstack/react-table";

import EyeIcon from "@/components/icons/EyeIcon";
import FilterableTable from "@/components/shared/FilterableTable";
import TableActionButtons from "@/components/shared/TableActionButtons";
import Tags from "@/components/shared/Tags";
import type { DailyLogEntry, LogStatus, LogType, ShiftPeriod } from "../data";

const SHIFT_VARIANT: Record<ShiftPeriod, "info" | "warning" | "purple" | "cyan"> = {
  Morning: "info",
  Afternoon: "warning",
  Evening: "purple",
  Night: "cyan",
};

const LOG_TYPE_VARIANT: Record<LogType, "info" | "neutral" | "warning" | "cyan"> = {
  "Care Note": "info",
  "Sleep / Mood": "neutral",
  "Medication Follow-up": "warning",
  "Behavior Alert": "cyan",
};

const STATUS_VARIANT: Record<LogStatus, "success" | "info" | "danger"> = {
  Submitted: "success",
  Draft: "info",
  Flagged: "danger",
};

function buildColumns(onView: (entry: DailyLogEntry) => void): ColumnDef<DailyLogEntry>[] {
  return [
    {
      accessorKey: "residentName",
      header: "Resident",
      cell: ({ row }) => (
        <div className="flex flex-col">
          <span className="font-semibold text-primary-navy-dark">
            {row.original.residentName}
          </span>
          <span className="text-xs text-info">ID: #{row.original.residentId}</span>
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: "residence",
      header: "Residence",
      cell: ({ row }) => (
        <div className="flex flex-col">
          <span className="text-foreground">{row.original.residence}</span>
          <span className="text-xs text-muted-foreground">{row.original.unit ?? "—"}</span>
        </div>
      ),
    },
    {
      accessorKey: "submittedAt",
      header: "Submitted At",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "shift",
      header: "Shift",
      cell: ({ getValue }) => {
        const shift = getValue<ShiftPeriod>();
        return (
          <Tags variant={SHIFT_VARIANT[shift]} size="sm" shape="rounded">
            {shift}
          </Tags>
        );
      },
    },
    {
      accessorKey: "logType",
      header: "Log Type",
      cell: ({ getValue }) => {
        const logType = getValue<LogType>();
        return (
          <Tags variant={LOG_TYPE_VARIANT[logType]} size="sm" shape="rounded">
            {logType}
          </Tags>
        );
      },
    },
    {
      id: "submittedBy",
      header: "Submitted By",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <span
            className="flex size-7 shrink-0 items-center justify-center rounded-full font-outfit text-[10.5px] font-semibold text-white"
            style={{ backgroundColor: row.original.submittedByColor }}
          >
            {row.original.submittedByInitials}
          </span>
          <span className="text-foreground">{row.original.submittedByName}</span>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<LogStatus>();
        return (
          <Tags variant={STATUS_VARIANT[status]} size="sm" shape="rounded">
            {status.toUpperCase()}
          </Tags>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <TableActionButtons
          actions={[
            {
              icon: <EyeIcon size={16} />,
              label: "View",
              onClick: () => onView(row.original),
            },
          ]}
        />
      ),
      enableHiding: false,
    },
  ];
}

export interface DailyLogTableProps {
  data: DailyLogEntry[];
  loading?: boolean;
  search?: { value: string; onChange: (value: string) => void };
  filters?: React.ReactNode;
  onView: (entry: DailyLogEntry) => void;
}

export default function DailyLogTable({
  data,
  loading = false,
  search,
  filters,
  onView,
}: DailyLogTableProps) {
  return (
    <FilterableTable
      title="Daily Log Entries"
      columns={buildColumns(onView)}
      data={data}
      loading={loading}
      onRowClick={onView}
      headerVariant="plain"
      search={search}
      filters={filters}
    />
  );
}
