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
import type { TaskEntry, TaskStatus } from "../data";

const STATUS_VARIANT: Record<TaskStatus, "success" | "warning" | "danger"> = {
  Completed: "success",
  Pending: "warning",
  Overdue: "danger",
};

function TaskRowActions({
  task,
  onView,
  onEdit,
  onDelete,
}: {
  task: TaskEntry;
  onView: (task: TaskEntry) => void;
  onEdit: (task: TaskEntry) => void;
  onDelete: (task: TaskEntry) => void;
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
              onView(task);
            }}
          >
            <Eye size={14} />
            View
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={(e) => {
              e.stopPropagation();
              onEdit(task);
            }}
          >
            <Pencil size={14} />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task);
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
  onView: (task: TaskEntry) => void,
  onEdit: (task: TaskEntry) => void,
  onDelete: (task: TaskEntry) => void,
): ColumnDef<TaskEntry>[] {
  return [
    {
      accessorKey: "name",
      header: "Task Name",
      cell: ({ getValue }) => <span className="font-semibold text-primary-navy-dark">{getValue<string>()}</span>,
      enableHiding: false,
    },
    {
      id: "assignee",
      header: "Assigned Staff",
      cell: ({ row }) => (
        <div className="flex items-center gap-2.5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[11px] font-bold text-secondary">
            {row.original.assigneeInitials}
          </span>
          <span className="text-foreground">{row.original.assigneeName}</span>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<TaskStatus>();
        return <Tags variant={STATUS_VARIANT[status]}>{status}</Tags>;
      },
    },
    {
      id: "progress",
      header: "Progress",
      cell: ({ row }) => {
        const { progressCompleted, progressTotal } = row.original;
        const percent = progressTotal > 0 ? Math.round((progressCompleted / progressTotal) * 100) : 0;
        return (
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-secondary" style={{ width: `${percent}%` }} />
            </div>
            <span className="font-outfit text-[12px] font-semibold text-primary-navy-dark">
              {progressCompleted}/{progressTotal}
            </span>
          </div>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => <TaskRowActions task={row.original} onView={onView} onEdit={onEdit} onDelete={onDelete} />,
      enableHiding: false,
    },
  ];
}

export interface TasksTableProps {
  data: TaskEntry[];
  pendingCount: number;
  loading?: boolean;
  onView: (task: TaskEntry) => void;
  onEdit: (task: TaskEntry) => void;
  onDelete: (task: TaskEntry) => void;
}

export default function TasksTable({ data, pendingCount, loading = false, onView, onEdit, onDelete }: TasksTableProps) {
  const columns = useMemo(() => buildColumns(onView, onEdit, onDelete), [onView, onEdit, onDelete]);

  return (
    <FilterableTable
      title="All Tasks"
      subtitle="Track progress across residences and staff"
      badge={
        <span className="rounded-full bg-muted px-2.5 py-1 font-outfit text-[11px] font-semibold text-muted-foreground">
          {pendingCount} pending
        </span>
      }
      columns={columns}
      data={data}
      loading={loading}
      onRowClick={onView}
    />
  );
}
