"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Eye, MoreVertical, Pencil, Trash2 } from "lucide-react";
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
import type { CaseStatus, IncidentEntry, IncidentSeverity, SupervisorReviewStatus } from "../data";
import {
  INCIDENT_RESIDENCE_FILTER_OPTIONS,
  INCIDENT_SEVERITY_FILTER_OPTIONS,
  INCIDENT_STATUS_FILTER_OPTIONS,
} from "../data";

const SEVERITY_VARIANT: Record<IncidentSeverity, "danger" | "warning" | "cyan" | "info"> = {
  Critical: "danger",
  High: "warning",
  Medium: "cyan",
  Low: "info",
};

const SUPERVISOR_VARIANT: Record<SupervisorReviewStatus, "info" | "success" | "warning"> = {
  Reviewing: "info",
  Approved: "success",
  Pending: "warning",
};

const CASE_STATUS_VARIANT: Record<CaseStatus, "neutral" | "info" | "cyan"> = {
  Draft: "neutral",
  Submitted: "info",
  "Under Investigation": "cyan",
};

function IncidentRowActions({
  incident,
  onView,
  onEdit,
  onDelete,
}: {
  incident: IncidentEntry;
  onView: (incident: IncidentEntry) => void;
  onEdit: (incident: IncidentEntry) => void;
  onDelete: (incident: IncidentEntry) => void;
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
              onView(incident);
            }}
          >
            <Eye size={14} />
            View
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={(e) => {
              e.stopPropagation();
              onEdit(incident);
            }}
          >
            <Pencil size={14} />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(incident);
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
  onView: (incident: IncidentEntry) => void,
  onEdit: (incident: IncidentEntry) => void,
  onDelete: (incident: IncidentEntry) => void,
): ColumnDef<IncidentEntry>[] {
  return [
    {
      accessorKey: "incidentId",
      header: "ID",
      cell: ({ getValue }) => <span className="font-semibold text-primary-navy-dark">{getValue<string>()}</span>,
      enableHiding: false,
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ getValue }) => <span className="font-semibold text-primary-navy-dark">{getValue<string>()}</span>,
    },
    {
      accessorKey: "client",
      header: "Client",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "residence",
      header: "Residence",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "severity",
      header: "Severity",
      cell: ({ getValue }) => {
        const severity = getValue<IncidentSeverity>();
        return (
          <Tags variant={SEVERITY_VARIANT[severity]}>{severity.toUpperCase()}</Tags>
        );
      },
    },
    {
      id: "dateTime",
      header: "Date / Time",
      cell: ({ row }) => (
        <div className="flex flex-col">
          <span className="text-foreground">{row.original.date}</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">{row.original.time}</span>
        </div>
      ),
    },
    {
      accessorKey: "supervisorStatus",
      header: "Supervisor",
      cell: ({ getValue }) => {
        const status = getValue<SupervisorReviewStatus>();
        return <Tags variant={SUPERVISOR_VARIANT[status]}>{status.toUpperCase()}</Tags>;
      },
    },
    {
      accessorKey: "caseStatus",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<CaseStatus>();
        return (
          <Tags variant={CASE_STATUS_VARIANT[status]} dot>
            {status}
          </Tags>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <IncidentRowActions incident={row.original} onView={onView} onEdit={onEdit} onDelete={onDelete} />
      ),
      enableHiding: false,
    },
  ];
}

export interface IncidentsTableProps {
  data: IncidentEntry[];
  loading?: boolean;
  totalCount: number;
  search: string;
  onView: (incident: IncidentEntry) => void;
  onEdit: (incident: IncidentEntry) => void;
  onDelete: (incident: IncidentEntry) => void;
}

export default function IncidentsTable({
  data,
  loading = false,
  totalCount,
  search,
  onView,
  onEdit,
  onDelete,
}: IncidentsTableProps) {
  const [severityFilter, setSeverityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [residenceFilter, setResidenceFilter] = useState("all");
  const debouncedSearch = useDebouncedValue(search, 250);

  const columns = useMemo(() => buildColumns(onView, onEdit, onDelete), [onView, onEdit, onDelete]);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((incident) => {
      const matchesSearch =
        !query ||
        incident.incidentId.toLowerCase().includes(query) ||
        incident.client.toLowerCase().includes(query) ||
        incident.residence.toLowerCase().includes(query);
      const matchesSeverity = severityFilter === "all" || incident.severity === severityFilter;
      const matchesStatus = statusFilter === "all" || incident.caseStatus === statusFilter;
      const matchesResidence = residenceFilter === "all" || incident.residence === residenceFilter;
      return matchesSearch && matchesSeverity && matchesStatus && matchesResidence;
    });
  }, [data, debouncedSearch, severityFilter, statusFilter, residenceFilter]);

  return (
    <FilterableTable
      title="All Reports"
      subtitle="Sorted by date reported · most recent first"
      badge={
        <span className="rounded-full bg-muted px-2.5 py-1 font-outfit text-[11px] font-semibold text-muted-foreground">
          {totalCount} reports
        </span>
      }
      columns={columns}
      data={filteredData}
      loading={loading}
      onRowClick={onView}
      filters={
        <>
          <Select
            items={INCIDENT_SEVERITY_FILTER_OPTIONS}
            value={severityFilter}
            onValueChange={(value) => setSeverityFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[130px] md:min-w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {INCIDENT_SEVERITY_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={INCIDENT_STATUS_FILTER_OPTIONS}
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[140px] md:min-w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {INCIDENT_STATUS_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={INCIDENT_RESIDENCE_FILTER_OPTIONS}
            value={residenceFilter}
            onValueChange={(value) => setResidenceFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[130px] md:min-w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {INCIDENT_RESIDENCE_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
      onClearFilters={() => {
        setSeverityFilter("all");
        setStatusFilter("all");
        setResidenceFilter("all");
      }}
    />
  );
}
