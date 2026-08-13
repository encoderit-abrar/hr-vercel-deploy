"use client";

import { Eye } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";

import FilterableTable from "@/components/shared/FilterableTable";
import Tags from "@/components/shared/Tags";
import type { CommunicationLogEntry } from "../../data";
import { LOG_STATUS_VARIANT, LOG_TYPE_VARIANT, PRIORITY_VARIANT } from "../../communicationFormOptions";

const columns: ColumnDef<CommunicationLogEntry>[] = [
  { accessorKey: "dateTime", header: "Date / Time" },
  { accessorKey: "sender", header: "Sender" },
  { accessorKey: "recipient", header: "Recipient" },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => <Tags variant={LOG_TYPE_VARIANT[row.original.type]} size="sm">{row.original.type}</Tags>,
  },
  {
    accessorKey: "contentPreview",
    header: "Content Preview",
    cell: ({ row }) => <span className="line-clamp-1 max-w-[280px]">{row.original.contentPreview}</span>,
  },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => <Tags variant={PRIORITY_VARIANT[row.original.priority]} size="sm">{row.original.priority}</Tags>,
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <div className="flex items-center gap-2.5">
        <button type="button" aria-label="View entry" className="text-muted-foreground transition-colors hover:text-secondary">
          <Eye size={15} />
        </button>
        <Tags variant={LOG_STATUS_VARIANT[row.original.status]} size="sm">{row.original.status}</Tags>
      </div>
    ),
  },
];

export default function CommunicationLogsTable({ data }: { data: CommunicationLogEntry[] }) {
  return (
    <FilterableTable
      title="Communication Logs"
      subtitle="Full audit trail of messages, emails, alerts and calls"
      columns={columns}
      data={data}
      emptyState="No log entries match these filters."
    />
  );
}
