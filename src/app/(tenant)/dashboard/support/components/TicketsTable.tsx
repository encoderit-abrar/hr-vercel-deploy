"use client";

import EyeIcon from "@/components/icons/EyeIcon";
import FilterIcon from "@/components/icons/FilterIcon";
import PencilIcon from "@/components/icons/PencilIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import FilterableTable from "@/components/shared/FilterableTable";
import SortableHeader from "@/components/shared/SortableHeader";
import TableActionButtons from "@/components/shared/TableActionButtons";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useTheme } from "@/components/shared/ThemeProvider";
import { cn } from "@/lib/utils";
import { ColumnDef } from "@tanstack/react-table";
import { Ticket as TicketIcon } from "lucide-react";
import { useMemo, useState } from "react";
import type { Ticket, TicketPriority, TicketStatus } from "../data";
import { PRIORITY_META, STATUS_META, type PillMeta } from "./ticketMeta";

const STATUS_SELECT_ITEMS = {
  all: "All Tickets",
  Open: "Open",
  "In Progress": "In Progress",
  Waiting: "Waiting",
  Closed: "Closed",
};

const PRIORITY_SELECT_ITEMS = {
  all: "All Priorities",
  Low: "Low",
  Medium: "Medium",
  High: "High",
  Critical: "Critical",
};

function MetaBadge({
  label,
  meta,
  isDark,
}: {
  label: string;
  meta: PillMeta;
  isDark: boolean;
}) {
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-[11.5px] font-semibold"
      style={{
        backgroundColor: isDark ? meta.darkBg : meta.bg,
        color: isDark ? meta.darkText : meta.text,
      }}
    >
      {label}
    </span>
  );
}

function buildColumns(
  onView: (ticket: Ticket) => void,
  onEdit: (ticket: Ticket) => void,
  onRequestDelete: (ticket: Ticket) => void,
  isDark: boolean,
): ColumnDef<Ticket>[] {
  return [
    {
      accessorKey: "ticketId",
      header: ({ column }) => (
        <SortableHeader column={column}>Ticket ID</SortableHeader>
      ),
      cell: ({ getValue }) => (
        <span className="font-semibold text-secondary">
          {getValue<string>()}
        </span>
      ),
    },
    {
      accessorKey: "subject",
      header: "Subject",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "priority",
      header: "Priority",
      cell: ({ getValue }) => {
        const priority = getValue<TicketPriority>();
        const meta = PRIORITY_META[priority];
        return <MetaBadge label={priority} meta={meta} isDark={isDark} />;
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<TicketStatus>();
        const meta = STATUS_META[status];
        return <MetaBadge label={status} meta={meta} isDark={isDark} />;
      },
    },
    {
      accessorKey: "lastUpdate",
      header: "Last Update",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      id: "actions",
      header: "Action",
      cell: ({ row }) => (
        <TableActionButtons
          actions={[
            {
              icon: <EyeIcon size={16} />,
              label: "View",
              onClick: () => onView(row.original),
            },
            {
              icon: <PencilIcon size={14} />,
              label: "Edit",
              onClick: () => onEdit(row.original),
            },
            {
              icon: <TrashIcon size={14} />,
              label: "Delete",
              tone: "danger" as const,
              onClick: () => onRequestDelete(row.original),
            },
          ]}
        />
      ),
      enableHiding: false,
    },
  ];
}

export interface TicketsTableProps {
  data: Ticket[];
  onView: (ticket: Ticket) => void;
  onEdit: (ticket: Ticket) => void;
  onRequestDelete: (ticket: Ticket) => void;
}

export default function TicketsTable({
  data,
  onView,
  onEdit,
  onRequestDelete,
}: TicketsTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [organizationFilter, setOrganizationFilter] = useState<string>("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const columns = useMemo(
    () => buildColumns(onView, onEdit, onRequestDelete, isDark),
    [onView, onEdit, onRequestDelete, isDark],
  );

  const organizationOptions = useMemo(
    () => Array.from(new Set(data.map((ticket) => ticket.organization))),
    [data],
  );
  const assigneeOptions = useMemo(
    () => Array.from(new Set(data.map((ticket) => ticket.assignee.name))),
    [data],
  );

  const organizationItems = useMemo(
    () => ({
      all: "All Organizations",
      ...Object.fromEntries(organizationOptions.map((org) => [org, org])),
    }),
    [organizationOptions],
  );
  const assigneeItems = useMemo(
    () => ({
      all: "All Assignees",
      ...Object.fromEntries(assigneeOptions.map((name) => [name, name])),
    }),
    [assigneeOptions],
  );

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((ticket) => {
      const matchesSearch =
        !query ||
        ticket.ticketId.toLowerCase().includes(query) ||
        ticket.subject.toLowerCase().includes(query) ||
        ticket.organization.toLowerCase().includes(query);
      const matchesStatus =
        statusFilter === "all" || ticket.status === statusFilter;
      const matchesPriority =
        priorityFilter === "all" || ticket.priority === priorityFilter;
      const matchesOrganization =
        organizationFilter === "all" ||
        ticket.organization === organizationFilter;
      const matchesAssignee =
        assigneeFilter === "all" || ticket.assignee.name === assigneeFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesOrganization &&
        matchesAssignee
      );
    });
  }, [
    data,
    debouncedSearch,
    statusFilter,
    priorityFilter,
    organizationFilter,
    assigneeFilter,
  ]);

  const openCount = useMemo(
    () => data.filter((t) => t.status === "Open").length,
    [data],
  );
  const criticalCount = useMemo(
    () => data.filter((t) => t.priority === "Critical").length,
    [data],
  );

  return (
    <FilterableTable
      title="All Tickets"
      titleIcon={
        <span className="flex size-9 items-center justify-center rounded-[10px] bg-[#EEF1F5] dark:bg-muted text-primary-navy-dark">
          <TicketIcon size={16} />
        </span>
      }
      subtitle={`${data.length} tickets · ${openCount} open · ${criticalCount} critical`}
      columns={columns}
      data={filteredData}
      onRowClick={onView}
      rowClassName={(ticket) =>
        cn(
          ticket.priority === "Critical" &&
            "bg-[#FDF3F3] hover:bg-[#FCEAEA] dark:bg-[#2a1616] dark:hover:bg-[#3b1b1b]",
        )
      }
      search={{
        value: searchInput,
        onChange: setSearchInput,
        placeholder: "Search tickets...",
      }}
      filters={
        <>
          <Select
            items={STATUS_SELECT_ITEMS}
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Tickets</SelectItem>
              <SelectItem value="Open">Open</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Waiting">Waiting</SelectItem>
              <SelectItem value="Closed">Closed</SelectItem>
            </SelectContent>
          </Select>

          <Select
            items={PRIORITY_SELECT_ITEMS}
            value={priorityFilter}
            onValueChange={(value) => setPriorityFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Critical">Critical</SelectItem>
            </SelectContent>
          </Select>

          <Select
            items={organizationItems}
            value={organizationFilter}
            onValueChange={(value) => setOrganizationFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Organizations</SelectItem>
              {organizationOptions.map((org) => (
                <SelectItem key={org} value={org}>
                  {org}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            items={assigneeItems}
            value={assigneeFilter}
            onValueChange={(value) => setAssigneeFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Assignees</SelectItem>
              {assigneeOptions.map((name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <button
            type="button"
            className="flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium text-info transition-colors hover:text-primary"
          >
            <FilterIcon size={14} />
            Filter
          </button>
        </>
      }
      onClearFilters={() => {
        setSearchInput("");
        setStatusFilter("all");
        setPriorityFilter("all");
        setOrganizationFilter("all");
        setAssigneeFilter("all");
      }}
    />
  );
}
