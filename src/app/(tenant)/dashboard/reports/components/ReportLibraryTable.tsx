"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Clock, Download, FileBarChart2, MoreVertical } from "lucide-react";
import { useMemo, useState } from "react";

import IconBox from "@/components/shared/IconBox";
import FilterableTable from "@/components/shared/FilterableTable";
import Tags from "@/components/shared/Tags";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { hexToRgba } from "@/lib/utils";
import type { ReportFormat, ReportLibraryEntry } from "../data";

const FORMAT_VARIANT: Record<ReportFormat, "danger" | "success" | "info"> = {
  PDF: "danger",
  CSV: "success",
  Excel: "info",
};

function buildColumns(
  onDownload: (report: ReportLibraryEntry) => void,
  onMore: (report: ReportLibraryEntry) => void,
): ColumnDef<ReportLibraryEntry>[] {
  return [
    {
      accessorKey: "name",
      header: "Report Name",
      cell: ({ row }) => (
        <div className="flex items-center gap-2.5">
          <IconBox
            bgColor="bg-secondary/10"
            size="size-8 shrink-0 !rounded-[9px]"
            className="pointer-events-none text-secondary"
          >
            <FileBarChart2 size={14} />
          </IconBox>
          <span className="font-semibold text-primary-navy-dark">{row.original.name}</span>
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ row }) => (
        <span
          className="rounded-[6px] px-2.5 py-1 font-outfit text-[11.5px] font-semibold"
          style={{ backgroundColor: hexToRgba(row.original.categoryColor, 0.12), color: row.original.categoryColor }}
        >
          {row.original.category}
        </span>
      ),
    },
    {
      accessorKey: "scope",
      header: "Scope",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "lastGenerated",
      header: "Last Generated",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "format",
      header: "Format",
      cell: ({ getValue }) => {
        const format = getValue<ReportFormat>();
        return (
          <Tags variant={FORMAT_VARIANT[format]} size="sm">
            {format}
          </Tags>
        );
      },
    },
    {
      accessorKey: "schedule",
      header: "Schedule",
      cell: ({ getValue }) => {
        const schedule = getValue<string | null>();
        if (!schedule) return <span className="text-[#C3CCD6]">—</span>;
        return (
          <span className="flex items-center gap-1.5 text-foreground">
            <Clock size={13} className="shrink-0 text-muted-foreground" />
            {schedule}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            aria-label="Download"
            onClick={(e) => {
              e.stopPropagation();
              onDownload(row.original);
            }}
            className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Download size={15} />
          </button>
          <button
            type="button"
            aria-label="More options"
            onClick={(e) => {
              e.stopPropagation();
              onMore(row.original);
            }}
            className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <MoreVertical size={15} />
          </button>
        </div>
      ),
      enableHiding: false,
    },
  ];
}

export interface ReportLibraryTableProps {
  data: ReportLibraryEntry[];
  loading?: boolean;
  onDownload: (report: ReportLibraryEntry) => void;
  onMore: (report: ReportLibraryEntry) => void;
}

export default function ReportLibraryTable({ data, loading = false, onDownload, onMore }: ReportLibraryTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(() => buildColumns(onDownload, onMore), [onDownload, onMore]);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    if (!query) return data;
    return data.filter(
      (report) =>
        report.name.toLowerCase().includes(query) || report.category.toLowerCase().includes(query),
    );
  }, [data, debouncedSearch]);

  return (
    <FilterableTable
      title="Report Library"
      badge={
        <span className="rounded-full bg-muted px-2.5 py-1 font-outfit text-[11px] font-semibold text-muted-foreground">
          {data.length} reports
        </span>
      }
      columns={columns}
      data={filteredData}
      loading={loading}
      search={{
        value: searchInput,
        onChange: setSearchInput,
        placeholder: "Search reports...",
      }}
    />
  );
}
