"use client";

import EyeIcon from "@/components/icons/EyeIcon";
import FilterIcon from "@/components/icons/FilterIcon";
import AvatarCell from "@/components/shared/AvatarCell";
import FilterableTable from "@/components/shared/FilterableTable";
import SortableHeader from "@/components/shared/SortableHeader";
import TableActionButtons from "@/components/shared/TableActionButtons";
import Tags from "@/components/shared/Tags";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { ColumnDef } from "@tanstack/react-table";
import { Lock } from "lucide-react";
import { useMemo, useState } from "react";
import type { Ticket, TicketPriority, TicketStatus } from "../data";

const PRIORITY_VARIANT: Record<TicketPriority, "success" | "warning" | "info" | "danger"> = {
  Low: "info",
  Medium: "warning",
  High: "success",
  Critical: "danger",
};

const STATUS_VARIANT: Record<TicketStatus, "success" | "info" | "cyan" | "neutral"> = {
  Open: "success",
  "In Progress": "info",
  Waiting: "cyan",
  Closed: "neutral",
};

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

function buildColumns(
  onView: (ticket: Ticket) => void,
  onRequestClose: (ticket: Ticket) => void,
): ColumnDef<Ticket>[] {
  return [
    {
      accessorKey: "ticketId",
      header: ({ column }) => (
        <SortableHeader column={column}>Tickets ID</SortableHeader>
      ),
      cell: ({ getValue }) => (
        <span className="font-medium text-[#4A4DFF]">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "organization",
      header: "Organization",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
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
        return <Tags variant={PRIORITY_VARIANT[priority]}>{priority}</Tags>;
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<TicketStatus>();
        return <Tags variant={STATUS_VARIANT[status]}>{status}</Tags>;
      },
    },
    {
      accessorKey: "assignee",
      header: "Assigned To",
      cell: ({ getValue }) => {
        const assignee = getValue<Ticket["assignee"]>();
        return (
          <AvatarCell
            size="size-7"
            initials={assignee.initials}
            title={assignee.name}
          />
        );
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
            ...(row.original.status !== "Closed"
              ? [
                  {
                    icon: <Lock size={14} />,
                    label: "Close Ticket",
                    tone: "danger" as const,
                    onClick: () => onRequestClose(row.original),
                  },
                ]
              : []),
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
  onRequestClose: (ticket: Ticket) => void;
}

export default function TicketsTable({
  data,
  onView,
  onRequestClose,
}: TicketsTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [organizationFilter, setOrganizationFilter] = useState<string>("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(
    () => buildColumns(onView, onRequestClose),
    [onView, onRequestClose],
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
      const matchesStatus = statusFilter === "all" || ticket.status === statusFilter;
      const matchesPriority =
        priorityFilter === "all" || ticket.priority === priorityFilter;
      const matchesOrganization =
        organizationFilter === "all" || ticket.organization === organizationFilter;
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
  }, [data, debouncedSearch, statusFilter, priorityFilter, organizationFilter, assigneeFilter]);

  return (
    <FilterableTable
      columns={columns}
      data={filteredData}
      onRowClick={onView}
      headerVariant="plain"
      shadow={false}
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
            Filters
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
