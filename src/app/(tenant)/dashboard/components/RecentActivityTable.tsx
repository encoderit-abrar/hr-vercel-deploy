"use client";

import { ColumnDef } from "@tanstack/react-table";

import SimpleTable from "@/components/shared/SimpleTable";
import Tags from "@/components/shared/Tags";
import {
  RECENT_ACTIVITY,
  type ActivityLogEntry,
  type ActivityModule,
} from "../data";

const MODULE_VARIANT: Record<ActivityModule, "cyan" | "danger" | "info"> = {
  MEDS: "cyan",
  INCIDENT: "danger",
  LOGS: "info",
};

const columns: ColumnDef<ActivityLogEntry>[] = [
  {
    accessorKey: "time",
    header: "Time",
    cell: ({ getValue }) => (
      <span className="text-muted-foreground">{getValue<string>()}</span>
    ),
  },
  {
    accessorKey: "module",
    header: "Module",
    cell: ({ getValue }) => {
      const activityModule = getValue<ActivityModule>();
      return (
        <Tags variant={MODULE_VARIANT[activityModule]} size="sm">
          {activityModule}
        </Tags>
      );
    },
  },
  {
    accessorKey: "residence",
    header: "Residence",
    cell: ({ getValue }) => (
      <span className="text-foreground">{getValue<string>()}</span>
    ),
  },
  {
    accessorKey: "user",
    header: "User",
    cell: ({ getValue }) => (
      <span className="font-medium text-primary-navy-dark">
        {getValue<string>()}
      </span>
    ),
  },
  {
    accessorKey: "activity",
    header: "Activity",
    cell: ({ row }) => (
      <span
        className={
          row.original.module === "INCIDENT"
            ? "font-medium text-critical"
            : "text-foreground"
        }
      >
        {row.original.activity}
      </span>
    ),
  },
];

export default function RecentActivityTable() {
  return (
    <SimpleTable
      columns={columns}
      data={RECENT_ACTIVITY}
      toolbar={
        <div className="flex items-center justify-between p-5">
          <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
            Recent Activity
          </h3>
          <button
            type="button"
            className="text-[13px] font-semibold text-secondary transition-colors hover:text-secondary-teal-hover"
          >
            View All
          </button>
        </div>
      }
    />
  );
}
