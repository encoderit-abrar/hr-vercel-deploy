"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Flag } from "lucide-react";

import PencilIcon from "@/components/icons/PencilIcon";
import FilterableTable from "@/components/shared/FilterableTable";
import TableActionButtons from "@/components/shared/TableActionButtons";
import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import type {
  AttendanceRecord,
  AttendanceStatus,
  VerificationMethod,
} from "../data";

const STATUS_VARIANT: Record<
  AttendanceStatus,
  "success" | "warning" | "danger"
> = {
  Completed: "success",
  "Late / Active": "warning",
  Missed: "danger",
};

const VERIFICATION_VARIANT: Record<
  VerificationMethod,
  "cyan" | "info" | "warning"
> = {
  GPS: "cyan",
  Selfie: "info",
  Pending: "warning",
};

function ClockCell({ time, label }: { time: string | null; label: string }) {
  const tone = label.includes("Late")
    ? "text-warning"
    : label === "No-show"
      ? "text-critical"
      : label === "On-time"
        ? "text-success"
        : "text-muted-foreground";

  return (
    <div className="flex flex-col">
      <span className={cn("font-outfit text-[13px] font-bold", tone)}>
        {time ?? "—"}
      </span>
      <span className={cn("font-outfit text-[11.5px]", tone)}>{label}</span>
    </div>
  );
}

function buildColumns(
  onEdit: (record: AttendanceRecord) => void,
  onFlag: (record: AttendanceRecord) => void,
): ColumnDef<AttendanceRecord>[] {
  return [
    {
      accessorKey: "staffName",
      header: "Staff Name",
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
            <span className="text-xs text-info">
              {row.original.role} · ID: {row.original.staffId}
            </span>
          </div>
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: "residence",
      header: "Residence",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      id: "shiftTime",
      header: "Shift Time",
      cell: ({ row }) => (
        <span className="text-foreground">
          {row.original.shiftStart} - {row.original.shiftEnd}
        </span>
      ),
    },
    {
      id: "clockIn",
      header: "Clock In",
      cell: ({ row }) => (
        <ClockCell
          time={row.original.clockInTime}
          label={row.original.clockInLabel}
        />
      ),
    },
    {
      id: "clockOut",
      header: "Clock Out",
      cell: ({ row }) => (
        <ClockCell
          time={row.original.clockOutTime}
          label={row.original.clockOutLabel}
        />
      ),
    },
    {
      id: "verification",
      header: "Verification",
      cell: ({ row }) =>
        row.original.noVerification ? (
          <Tags variant="danger" size="sm" shape="rounded">
            NO VERIFICATION
          </Tags>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {row.original.verification.map((method) => (
              <Tags
                key={method}
                variant={VERIFICATION_VARIANT[method]}
                size="sm"
                shape="rounded"
              >
                {method.toUpperCase()}
              </Tags>
            ))}
          </div>
        ),
    },
    {
      accessorKey: "breakDuration",
      header: "Break",
      cell: ({ getValue }) => (
        <span className="text-foreground">
          {getValue<string | null>() ?? "—"}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<AttendanceStatus>();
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
              icon: <PencilIcon size={14} />,
              label: "Edit",
              onClick: () => onEdit(row.original),
            },
          ]}
        />
      ),
      enableHiding: false,
    },
  ];
}

export interface AttendanceTableProps {
  data: AttendanceRecord[];
  loading?: boolean;
  filters?: React.ReactNode;
  onEdit: (record: AttendanceRecord) => void;
  onFlag: (record: AttendanceRecord) => void;
}

export default function AttendanceTable({
  data,
  loading = false,
  filters,
  onEdit,
  onFlag,
}: AttendanceTableProps) {
  return (
    <FilterableTable
      columns={buildColumns(onEdit, onFlag)}
      data={data}
      loading={loading}
      headerVariant="plain"
      filters={filters}
    />
  );
}
