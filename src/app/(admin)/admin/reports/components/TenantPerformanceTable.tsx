"use client";

import EyeIcon from "@/components/icons/EyeIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import AvatarCell from "@/components/shared/AvatarCell";
import FilterableTable from "@/components/shared/FilterableTable";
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
import { ArrowDown, ArrowUp } from "lucide-react";
import { useMemo, useState } from "react";
import type { TenantPerformanceRow } from "../data";

const STATUS_VARIANT: Record<
  TenantPerformanceRow["status"],
  "success" | "neutral"
> = {
  Active: "success",
  Inactive: "neutral",
};

const ORGANIZATION_SELECT_ITEMS = {
  all: "All Organizations",
};

const STATUS_SELECT_ITEMS = {
  all: "All Statuses",
  Active: "Active",
  Inactive: "Inactive",
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function buildColumns(
  onView: (row: TenantPerformanceRow) => void,
  onDelete: (row: TenantPerformanceRow) => void,
): ColumnDef<TenantPerformanceRow>[] {
  return [
    {
      accessorKey: "sl",
      header: "SL",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<number>()}</span>
      ),
    },
    {
      accessorKey: "organization",
      header: "Organization",
      cell: ({ row }) => (
        <AvatarCell
          initials={row.original.initials}
          title={row.original.organization}
        />
      ),
      enableHiding: false,
    },
    {
      accessorKey: "activeUsers",
      header: "Active Users",
      cell: ({ getValue }) => (
        <span className="text-foreground">
          {getValue<number>().toLocaleString()}
        </span>
      ),
    },
    {
      accessorKey: "monthlyRevenue",
      header: "Monthly Revenue",
      cell: ({ getValue }) => (
        <span className="text-foreground">
          {currencyFormatter.format(getValue<number>())}
        </span>
      ),
    },
    {
      accessorKey: "growth",
      header: "Growth",
      cell: ({ getValue }) => {
        const growth = getValue<number>();
        const isUp = growth >= 0;
        const Arrow = isUp ? ArrowUp : ArrowDown;
        return (
          <span
            className={`flex items-center gap-1 font-medium ${
              isUp ? "text-success-strong" : "text-critical"
            }`}
          >
            <Arrow size={13} />
            {Math.abs(growth).toFixed(1)}%
          </span>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<TenantPerformanceRow["status"]>();
        return <Tags variant={STATUS_VARIANT[status]}>{status}</Tags>;
      },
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
              icon: <TrashIcon size={14} />,
              label: "Delete",
              tone: "danger",
              onClick: () => onDelete(row.original),
            },
          ]}
        />
      ),
      enableHiding: false,
    },
  ];
}

export interface TenantPerformanceTableProps {
  data: TenantPerformanceRow[];
  onView: (row: TenantPerformanceRow) => void;
  onDelete: (row: TenantPerformanceRow) => void;
}

export default function TenantPerformanceTable({
  data,
  onView,
  onDelete,
}: TenantPerformanceTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [organizationFilter, setOrganizationFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(() => buildColumns(onView, onDelete), [onView, onDelete]);

  const organizationItems = useMemo(() => {
    const unique = Array.from(new Set(data.map((row) => row.organization)));
    return {
      ...ORGANIZATION_SELECT_ITEMS,
      ...Object.fromEntries(unique.map((name) => [name, name])),
    };
  }, [data]);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((row) => {
      const matchesSearch =
        !query || row.organization.toLowerCase().includes(query);
      const matchesOrganization =
        organizationFilter === "all" ||
        row.organization === organizationFilter;
      const matchesStatus =
        statusFilter === "all" || row.status === statusFilter;

      return matchesSearch && matchesOrganization && matchesStatus;
    });
  }, [data, debouncedSearch, organizationFilter, statusFilter]);

  return (
    <FilterableTable
      title="Top Performing Tenants"
      columns={columns}
      data={filteredData}
      onRowClick={onView}
      headerVariant="plain"
      search={{
        value: searchInput,
        onChange: setSearchInput,
        placeholder: "Search organizations...",
      }}
      filters={
        <>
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
              {Object.keys(organizationItems)
                .filter((key) => key !== "all")
                .map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>

          <Select
            items={STATUS_SELECT_ITEMS}
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </>
      }
      onClearFilters={() => {
        setSearchInput("");
        setOrganizationFilter("all");
        setStatusFilter("all");
      }}
    />
  );
}
