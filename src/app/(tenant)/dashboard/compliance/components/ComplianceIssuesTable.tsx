"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Eye, MoreVertical } from "lucide-react";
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
import type { ComplianceIssue, IssueSeverity, IssueStatus } from "../data";
import {
  ISSUE_SEVERITY_FILTER_OPTIONS,
  ISSUE_SOURCE_FILTER_OPTIONS,
  ISSUE_STATUS_FILTER_OPTIONS,
} from "../data";

const SEVERITY_VARIANT: Record<IssueSeverity, "danger" | "warning" | "cyan" | "info"> = {
  Critical: "danger",
  High: "warning",
  Medium: "cyan",
  Low: "info",
};

const STATUS_VARIANT: Record<IssueStatus, "neutral" | "info" | "success"> = {
  Open: "neutral",
  "In Progress": "info",
  Resolved: "success",
  Closed: "success",
};

function IssueRowActions({ issue, onView }: { issue: ComplianceIssue; onView: (issue: ComplianceIssue) => void }) {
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
              onView(issue);
            }}
          >
            <Eye size={14} />
            Review
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function buildColumns(onView: (issue: ComplianceIssue) => void): ColumnDef<ComplianceIssue>[] {
  return [
    {
      accessorKey: "issue",
      header: "Issue / Source",
      cell: ({ row }) => (
        <div className="flex flex-col">
          <span className="font-semibold text-primary-navy-dark">{row.original.issue}</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">{row.original.source}</span>
        </div>
      ),
      enableHiding: false,
    },
    {
      id: "residencePerson",
      header: "Residence / Person",
      cell: ({ row }) => (
        <div className="flex flex-col">
          <span className="text-foreground">{row.original.residence}</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">{row.original.person}</span>
        </div>
      ),
    },
    {
      accessorKey: "severity",
      header: "Severity",
      cell: ({ getValue }) => {
        const severity = getValue<IssueSeverity>();
        return <Tags variant={SEVERITY_VARIANT[severity]}>{severity}</Tags>;
      },
    },
    {
      accessorKey: "dueDate",
      header: "Due Date",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "assignedTo",
      header: "Assigned To",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<IssueStatus>();
        return <Tags variant={STATUS_VARIANT[status]}>{status}</Tags>;
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => <IssueRowActions issue={row.original} onView={onView} />,
      enableHiding: false,
    },
  ];
}

export interface ComplianceIssuesTableProps {
  data: ComplianceIssue[];
  loading?: boolean;
  onView: (issue: ComplianceIssue) => void;
}

export default function ComplianceIssuesTable({ data, loading = false, onView }: ComplianceIssuesTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");
  const debouncedSearch = useDebouncedValue(search, 250);

  const columns = useMemo(() => buildColumns(onView), [onView]);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((issue) => {
      const matchesSearch =
        !query ||
        issue.issue.toLowerCase().includes(query) ||
        issue.residence.toLowerCase().includes(query) ||
        issue.person.toLowerCase().includes(query);
      const matchesStatus = statusFilter === "all" || issue.status === statusFilter;
      const matchesSeverity = severityFilter === "all" || issue.severity === severityFilter;
      const matchesSource = sourceFilter === "all" || issue.source === sourceFilter;
      return matchesSearch && matchesStatus && matchesSeverity && matchesSource;
    });
  }, [data, debouncedSearch, statusFilter, severityFilter, sourceFilter]);

  return (
    <FilterableTable
      title="Compliance Issues Queue"
      className="min-w-0"
      columns={columns}
      data={filteredData}
      loading={loading}
      onRowClick={onView}
      search={{ value: search, onChange: setSearch, placeholder: "Search issues..." }}
      filters={
        <>
          <Select items={ISSUE_STATUS_FILTER_OPTIONS} value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? "all")}>
            <SelectTrigger className="h-9 min-w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {ISSUE_STATUS_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select items={ISSUE_SEVERITY_FILTER_OPTIONS} value={severityFilter} onValueChange={(v) => setSeverityFilter(v ?? "all")}>
            <SelectTrigger className="h-9 min-w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {ISSUE_SEVERITY_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select items={ISSUE_SOURCE_FILTER_OPTIONS} value={sourceFilter} onValueChange={(v) => setSourceFilter(v ?? "all")}>
            <SelectTrigger className="h-9 min-w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {ISSUE_SOURCE_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
      onClearFilters={() => {
        setStatusFilter("all");
        setSeverityFilter("all");
        setSourceFilter("all");
      }}
    />
  );
}
