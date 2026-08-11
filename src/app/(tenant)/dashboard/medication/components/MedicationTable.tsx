"use client";

import { ColumnDef } from "@tanstack/react-table";

import EyeIcon from "@/components/icons/EyeIcon";
import FilterableTable from "@/components/shared/FilterableTable";
import TableActionButtons from "@/components/shared/TableActionButtons";
import Tags from "@/components/shared/Tags";
import type { MedicationEntry, MedicationStatus } from "../data";

const STATUS_VARIANT: Record<MedicationStatus, "success" | "danger" | "warning" | "neutral"> = {
  Administered: "success",
  Missed: "danger",
  Due: "warning",
  Overdue: "danger",
  Skipped: "neutral",
  Refused: "danger",
  Held: "warning",
};

function buildColumns(onView: (entry: MedicationEntry) => void): ColumnDef<MedicationEntry>[] {
  return [
  {
    accessorKey: "residentName",
    header: "Resident",
    cell: ({ row }) => (
      <div className="flex items-center gap-2.5">
        <span
          className="flex size-8 shrink-0 items-center justify-center rounded-full font-outfit text-[11px] font-semibold text-white"
          style={{ backgroundColor: row.original.residentAvatarColor }}
        >
          {row.original.residentInitials}
        </span>
        <div className="flex flex-col">
          <span className="font-semibold text-primary-navy-dark">{row.original.residentName}</span>
          <span className="text-xs text-muted-foreground">{row.original.prescriber}</span>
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
    accessorKey: "medication",
    header: "Medication",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <span
          className="size-2 shrink-0 rounded-full"
          style={{ backgroundColor: row.original.medicationDotColor }}
        />
        <span className="font-semibold text-foreground">{row.original.medication}</span>
      </div>
    ),
  },
  {
    accessorKey: "dosage",
    header: "Dosage",
    cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
  },
  {
    accessorKey: "scheduleSlot",
    header: "Schedule",
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-semibold text-foreground">{row.original.scheduleSlot}</span>
        <span className="text-xs text-muted-foreground">{row.original.scheduleTime}</span>
      </div>
    ),
  },
  {
    accessorKey: "lastAdministered",
    header: "Last Admin",
    cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
  },
  {
    accessorKey: "nextDue",
    header: "Next Due",
    cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue<MedicationStatus>();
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

export interface MedicationTableProps {
  title: string;
  badgeLabel: string;
  data: MedicationEntry[];
  loading?: boolean;
  search?: { value: string; onChange: (value: string) => void };
  filters?: React.ReactNode;
  onView: (entry: MedicationEntry) => void;
}

export default function MedicationTable({
  title,
  badgeLabel,
  data,
  loading = false,
  search,
  filters,
  onView,
}: MedicationTableProps) {
  return (
    <FilterableTable
      title={title}
      badge={
        <Tags variant="info" size="sm" shape="pill">
          {badgeLabel}
        </Tags>
      }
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
