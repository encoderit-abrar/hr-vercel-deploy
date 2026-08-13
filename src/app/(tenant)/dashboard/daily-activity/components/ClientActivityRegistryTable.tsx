"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Eye, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { useMemo } from "react";

import FilterableTable from "@/components/shared/FilterableTable";
import Tags from "@/components/shared/Tags";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { ActivityEntry, ActivityStatus, ActivityType } from "../data";

const TYPE_VARIANT: Record<ActivityType, "info" | "cyan" | "warning" | "success" | "purple"> = {
  "Personal Activity": "info",
  "Health Observation": "cyan",
  "Medication Related": "warning",
  "Care Activity": "success",
  "Behaviour Update": "purple",
};

const STATUS_VARIANT: Record<ActivityStatus, "success" | "info" | "warning"> = {
  Completed: "success",
  Reviewed: "info",
  "Pending Review": "warning",
};

function ActivityRowActions({
  activity,
  onView,
  onEdit,
  onDelete,
}: {
  activity: ActivityEntry;
  onView: (activity: ActivityEntry) => void;
  onEdit: (activity: ActivityEntry) => void;
  onDelete: (activity: ActivityEntry) => void;
}) {
  return (
    <div className="flex justify-end">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <button
              type="button"
              className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Row actions"
              onClick={(e) => e.stopPropagation()}
            />
          }
        >
          <MoreVertical size={16} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onClick={(e) => {
              e.stopPropagation();
              onView(activity);
            }}
          >
            <Eye size={14} />
            View
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={(e) => {
              e.stopPropagation();
              onEdit(activity);
            }}
          >
            <Pencil size={14} />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(activity);
            }}
          >
            <Trash2 size={14} />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function buildColumns(
  onView: (activity: ActivityEntry) => void,
  onEdit: (activity: ActivityEntry) => void,
  onDelete: (activity: ActivityEntry) => void,
): ColumnDef<ActivityEntry>[] {
  return [
    {
      accessorKey: "activityId",
      header: "Activity ID",
      cell: ({ getValue }) => <span className="font-semibold text-primary-navy-dark">{getValue<string>()}</span>,
      enableHiding: false,
    },
    {
      accessorKey: "clientName",
      header: "Client",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "type",
      header: "Activity Type",
      cell: ({ getValue }) => {
        const type = getValue<ActivityType>();
        return <Tags variant={TYPE_VARIANT[type]}>{type}</Tags>;
      },
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ getValue }) => (
        <span className="line-clamp-2 max-w-[240px] text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      id: "recordedBy",
      header: "Recorded By",
      cell: ({ row }) => (
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[11px] font-bold text-secondary">
            {row.original.recordedByInitials}
          </span>
          <span className="text-foreground">{row.original.recordedByName}</span>
        </div>
      ),
    },
    {
      accessorKey: "dateTime",
      header: "Date & Time",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<ActivityStatus>();
        return <Tags variant={STATUS_VARIANT[status]}>{status}</Tags>;
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <ActivityRowActions activity={row.original} onView={onView} onEdit={onEdit} onDelete={onDelete} />
      ),
      enableHiding: false,
    },
  ];
}

export interface ClientActivityRegistryTableProps {
  data: ActivityEntry[];
  pendingReviewCount: number;
  loading?: boolean;
  onView: (activity: ActivityEntry) => void;
  onEdit: (activity: ActivityEntry) => void;
  onDelete: (activity: ActivityEntry) => void;
}

export default function ClientActivityRegistryTable({
  data,
  pendingReviewCount,
  loading = false,
  onView,
  onEdit,
  onDelete,
}: ClientActivityRegistryTableProps) {
  const columns = useMemo(() => buildColumns(onView, onEdit, onDelete), [onView, onEdit, onDelete]);

  return (
    <FilterableTable
      title="Client Activity Registry"
      subtitle="Most recent activity first"
      badge={
        <span className="rounded-full bg-warning-bg px-2.5 py-1 font-outfit text-[11px] font-semibold text-warning">
          {pendingReviewCount} pending review
        </span>
      }
      columns={columns}
      data={data}
      loading={loading}
      onRowClick={onView}
    />
  );
}
