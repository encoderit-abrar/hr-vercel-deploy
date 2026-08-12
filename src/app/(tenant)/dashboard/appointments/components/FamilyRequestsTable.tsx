"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Check, MoreVertical, X } from "lucide-react";
import { useMemo, useState } from "react";

import FilterableTable from "@/components/shared/FilterableTable";
import Tags from "@/components/shared/Tags";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import type { FamilyRequestEntry, RequestStatus, RequestType } from "../data";
import {
  REQUEST_RESIDENCE_FILTER_OPTIONS,
  REQUEST_STATUS_FILTER_OPTIONS,
  REQUEST_TYPE_FILTER_OPTIONS,
} from "../data";

const TYPE_VARIANT: Record<RequestType, "info" | "purple"> = {
  Appointment: "info",
  "Family Visit": "purple",
};

const STATUS_VARIANT: Record<RequestStatus, "warning" | "cyan" | "success" | "danger" | "info" | "neutral"> = {
  Pending: "warning",
  "Reschedule Requested": "cyan",
  Approved: "success",
  Rejected: "danger",
  Completed: "info",
  Cancelled: "neutral",
};

function RequestRowActions({
  request,
  onView,
  onApprove,
  onReject,
}: {
  request: FamilyRequestEntry;
  onView: (request: FamilyRequestEntry) => void;
  onApprove: (request: FamilyRequestEntry) => void;
  onReject: (request: FamilyRequestEntry) => void;
}) {
  const isPending = request.status === "Pending" || request.status === "Reschedule Requested";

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
              onView(request);
            }}
          >
            View Details
          </DropdownMenuItem>
          {isPending && (
            <>
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation();
                  onApprove(request);
                }}
              >
                <Check size={14} />
                Approve
              </DropdownMenuItem>
              <DropdownMenuItem
                variant="destructive"
                onClick={(e) => {
                  e.stopPropagation();
                  onReject(request);
                }}
              >
                <X size={14} />
                Reject
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function buildColumns(
  onView: (request: FamilyRequestEntry) => void,
  onApprove: (request: FamilyRequestEntry) => void,
  onReject: (request: FamilyRequestEntry) => void,
): ColumnDef<FamilyRequestEntry>[] {
  return [
    {
      accessorKey: "requestId",
      header: "Request ID",
      cell: ({ getValue }) => <span className="font-semibold text-primary-navy-dark">{getValue<string>()}</span>,
      enableHiding: false,
    },
    {
      accessorKey: "client",
      header: "Client",
      cell: ({ getValue }) => <span className="font-semibold text-primary-navy-dark">{getValue<string>()}</span>,
    },
    {
      accessorKey: "requestedBy",
      header: "Requested By",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "relationship",
      header: "Relationship",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "requestType",
      header: "Request Type",
      cell: ({ getValue }) => {
        const type = getValue<RequestType>();
        return <Tags variant={TYPE_VARIANT[type]}>{type}</Tags>;
      },
    },
    {
      accessorKey: "requestedDate",
      header: "Requested Date",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "time",
      header: "Time",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "residence",
      header: "Residence",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "purpose",
      header: "Purpose",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<RequestStatus>();
        return <Tags variant={STATUS_VARIANT[status]}>{status}</Tags>;
      },
    },
    {
      accessorKey: "reviewedBy",
      header: "Reviewed By",
      cell: ({ getValue }) => {
        const reviewedBy = getValue<string | null>();
        return <span className="text-foreground">{reviewedBy ?? "—"}</span>;
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <RequestRowActions request={row.original} onView={onView} onApprove={onApprove} onReject={onReject} />
      ),
      enableHiding: false,
    },
  ];
}

export interface FamilyRequestsTableProps {
  data: FamilyRequestEntry[];
  loading?: boolean;
  totalCount: number;
  /** Controlled from the page's shared search box in AppointmentsTabBar — this table has no search box of its own. */
  search: string;
  onView: (request: FamilyRequestEntry) => void;
  onApprove: (request: FamilyRequestEntry) => void;
  onReject: (request: FamilyRequestEntry) => void;
}

export default function FamilyRequestsTable({
  data,
  loading = false,
  totalCount,
  search,
  onView,
  onApprove,
  onReject,
}: FamilyRequestsTableProps) {
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [residenceFilter, setResidenceFilter] = useState("all");
  const debouncedSearch = useDebouncedValue(search, 250);

  const columns = useMemo(() => buildColumns(onView, onApprove, onReject), [onView, onApprove, onReject]);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((request) => {
      const matchesSearch =
        !query ||
        request.requestId.toLowerCase().includes(query) ||
        request.client.toLowerCase().includes(query) ||
        request.requestedBy.toLowerCase().includes(query);
      const matchesType = typeFilter === "all" || request.requestType === typeFilter;
      const matchesStatus = statusFilter === "all" || request.status === statusFilter;
      const matchesResidence = residenceFilter === "all" || request.residence === residenceFilter;
      return matchesSearch && matchesType && matchesStatus && matchesResidence;
    });
  }, [data, debouncedSearch, typeFilter, statusFilter, residenceFilter]);

  return (
    <FilterableTable
      title="Family Requests Requiring Approval"
      subtitle="Sorted by requested date · earliest first"
      badge={
        <span className="rounded-full bg-muted px-2.5 py-1 font-outfit text-[11px] font-semibold text-muted-foreground">
          {totalCount} requests
        </span>
      }
      columns={columns}
      data={filteredData}
      loading={loading}
      onRowClick={onView}
      filters={
        <>
          <Select
            items={REQUEST_TYPE_FILTER_OPTIONS}
            value={typeFilter}
            onValueChange={(value) => setTypeFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[130px] md:min-w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {REQUEST_TYPE_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={REQUEST_STATUS_FILTER_OPTIONS}
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[140px] md:min-w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {REQUEST_STATUS_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={REQUEST_RESIDENCE_FILTER_OPTIONS}
            value={residenceFilter}
            onValueChange={(value) => setResidenceFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[130px] md:min-w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {REQUEST_RESIDENCE_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
      onClearFilters={() => {
        setTypeFilter("all");
        setStatusFilter("all");
        setResidenceFilter("all");
      }}
    />
  );
}
