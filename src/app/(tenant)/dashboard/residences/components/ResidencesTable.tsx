"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useMemo, useState } from "react";

import EyeIcon from "@/components/icons/EyeIcon";
import PencilIcon from "@/components/icons/PencilIcon";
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
import type { ResidenceStatus, ResidenceSummary } from "../data";

const STATUS_VARIANT: Record<ResidenceStatus, "success" | "danger" | "warning"> = {
  Active: "success",
  "Full Capacity": "danger",
  "Under Renovation": "warning",
};

const STATUS_SELECT_ITEMS = {
  all: "All Statuses",
  Active: "Active",
  "Full Capacity": "Full Capacity",
  "Under Renovation": "Under Renovation",
};

function buildColumns(
  onView: (residence: ResidenceSummary) => void,
  onEdit: (residence: ResidenceSummary) => void,
): ColumnDef<ResidenceSummary>[] {
  return [
    {
      accessorKey: "name",
      header: ({ column }) => (
        <SortableHeader column={column}>Residence Name</SortableHeader>
      ),
      cell: ({ row }) => (
        <div className="flex flex-col">
          <span className="font-semibold text-primary-navy-dark">
            {row.original.name}
          </span>
          <span className="text-xs text-info">{row.original.address}</span>
        </div>
      ),
      enableHiding: false,
    },
    {
      id: "capacity",
      header: "Capacity",
      cell: ({ row }) => (
        <span className="text-foreground">
          {row.original.capacityUsed} / {row.original.capacityTotal} Beds
        </span>
      ),
    },
    {
      accessorKey: "activeClients",
      header: "Active Clients",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<number>()} Clients</span>
      ),
    },
    {
      accessorKey: "assignedStaff",
      header: "Assigned Staff",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<number>()} Members</span>
      ),
    },
    {
      accessorKey: "primaryManager",
      header: "Primary Manager",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<ResidenceStatus>();
        return <Tags variant={STATUS_VARIANT[status]}>{status}</Tags>;
      },
    },
    {
      accessorKey: "gpsRadiusMeters",
      header: "GPS Radius",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<number>()}m</span>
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
          ]}
        />
      ),
      enableHiding: false,
    },
  ];
}

export interface ResidencesTableProps {
  data: ResidenceSummary[];
  loading?: boolean;
  onView: (residence: ResidenceSummary) => void;
  onEdit: (residence: ResidenceSummary) => void;
}

export default function ResidencesTable({
  data,
  loading = false,
  onView,
  onEdit,
}: ResidencesTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(() => buildColumns(onView, onEdit), [onView, onEdit]);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((residence) => {
      const matchesSearch =
        !query ||
        residence.name.toLowerCase().includes(query) ||
        residence.primaryManager.toLowerCase().includes(query);
      const matchesStatus =
        statusFilter === "all" || residence.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [data, debouncedSearch, statusFilter]);

  return (
    <FilterableTable
      columns={columns}
      data={filteredData}
      loading={loading}
      onRowClick={onView}
      headerVariant="plain"
      shadow={false}
      search={{
        value: searchInput,
        onChange: setSearchInput,
        placeholder: "Search by residence name or manager....",
      }}
      filters={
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
            <SelectItem value="Full Capacity">Full Capacity</SelectItem>
            <SelectItem value="Under Renovation">Under Renovation</SelectItem>
          </SelectContent>
        </Select>
      }
      onClearFilters={() => {
        setSearchInput("");
        setStatusFilter("all");
      }}
    />
  );
}
