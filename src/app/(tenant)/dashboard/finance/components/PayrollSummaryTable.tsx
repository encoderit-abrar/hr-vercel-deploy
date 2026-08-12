"use client";

import { ColumnDef } from "@tanstack/react-table";
import { MoreVertical } from "lucide-react";
import { useMemo, useState } from "react";

import FilterableTable from "@/components/shared/FilterableTable";
import Tags from "@/components/shared/Tags";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import type { PayrollSummaryRow } from "../data";

function formatCurrency(value: number): string {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function PayrollRowActions({
  row,
  onViewDetails,
}: {
  row: PayrollSummaryRow;
  onViewDetails: (row: PayrollSummaryRow) => void;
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
              onViewDetails(row);
            }}
          >
            View Details
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function buildColumns(onViewDetails: (row: PayrollSummaryRow) => void): ColumnDef<PayrollSummaryRow>[] {
  return [
    {
      accessorKey: "staffName",
      header: "Staff Name",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-full font-outfit text-[12px] font-semibold text-white"
            style={{ backgroundColor: row.original.avatarColor }}
          >
            {row.original.initials}
          </span>
          <div className="flex flex-col">
            <span className="font-semibold text-primary-navy-dark">{row.original.staffName}</span>
            <span className="text-xs text-info">{row.original.role}</span>
          </div>
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: "residence",
      header: "Residence",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "regularHrs",
      header: "Regular Hrs",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<number>().toFixed(2)}</span>,
    },
    {
      accessorKey: "paymentDuration",
      header: "Payment Duration",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "rate",
      header: "Rate",
      cell: ({ getValue }) => <span className="text-foreground">{formatCurrency(getValue<number>())}</span>,
    },
    {
      accessorKey: "grossPay",
      header: "Gross Pay",
      cell: ({ getValue }) => <span className="text-foreground">{formatCurrency(getValue<number>())}</span>,
    },
    {
      accessorKey: "deductions",
      header: "Deductions",
      cell: ({ getValue }) => <span className="text-critical">{formatCurrency(getValue<number>())}</span>,
    },
    {
      accessorKey: "netPay",
      header: "Net Pay",
      cell: ({ getValue }) => (
        <span className="font-semibold text-primary-navy-dark">{formatCurrency(getValue<number>())}</span>
      ),
    },
    {
      accessorKey: "flagged",
      header: "Status",
      cell: ({ getValue }) =>
        getValue<boolean>() ? (
          <Tags variant="danger" size="sm">
            Review
          </Tags>
        ) : (
          <span className="text-[#C3CCD6]">—</span>
        ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => <PayrollRowActions row={row.original} onViewDetails={onViewDetails} />,
      enableHiding: false,
    },
  ];
}

export interface PayrollSummaryTableProps {
  data: PayrollSummaryRow[];
  loading?: boolean;
  payPeriodLabel: string;
  onViewDetails: (row: PayrollSummaryRow) => void;
}

export default function PayrollSummaryTable({
  data,
  loading = false,
  payPeriodLabel,
  onViewDetails,
}: PayrollSummaryTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(() => buildColumns(onViewDetails), [onViewDetails]);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    if (!query) return data;
    return data.filter(
      (row) =>
        row.staffName.toLowerCase().includes(query) || row.residence.toLowerCase().includes(query),
    );
  }, [data, debouncedSearch]);

  return (
    <FilterableTable
      title="Payroll Summary"
      subtitle={`Pay period ${payPeriodLabel} · ${data.length} staff`}
      columns={columns}
      data={filteredData}
      loading={loading}
      search={{
        value: searchInput,
        onChange: setSearchInput,
        placeholder: "Search staff or residence...",
      }}
    />
  );
}
