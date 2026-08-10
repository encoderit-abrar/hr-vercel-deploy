"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useMemo, useState } from "react";

import EyeIcon from "@/components/icons/EyeIcon";
import PencilIcon from "@/components/icons/PencilIcon";
import TrashIcon from "@/components/icons/TrashIcon";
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
import type {
  ClientCareLevel,
  ClientComplianceStatus,
  ClientDirectoryRow,
  ClientDirectoryStatus,
} from "../data";

const CARE_LEVEL_VARIANT: Record<ClientCareLevel, "info" | "warning"> = {
  "Level 1": "info",
  "Level 2": "info",
  "Level 3": "warning",
};

const STATUS_VARIANT: Record<ClientDirectoryStatus, "success" | "warning" | "info" | "neutral"> = {
  Active: "success",
  "On Leave": "warning",
  Pending: "info",
  Inactive: "neutral",
};

const COMPLIANCE_COLOR: Record<ClientComplianceStatus, string> = {
  Complete: "#3FA66D",
  "Missing Docs": "#E9A23B",
};

const RESIDENCE_SELECT_ITEMS = {
  all: "All Residences",
  "Oak Haven": "Oak Haven",
  "Pine Crest": "Pine Crest",
};

const CARE_LEVEL_SELECT_ITEMS = {
  all: "All Levels",
  "Level 1": "Level 1",
  "Level 2": "Level 2",
  "Level 3": "Level 3",
};

const STATUS_SELECT_ITEMS = {
  all: "Any Status",
  Active: "Active",
  "On Leave": "On Leave",
  Pending: "Pending",
  Inactive: "Inactive",
};

function buildColumns(
  onView: (client: ClientDirectoryRow) => void,
  onEdit: (client: ClientDirectoryRow) => void,
  onDelete: (client: ClientDirectoryRow) => void,
): ColumnDef<ClientDirectoryRow>[] {
  return [
    {
      accessorKey: "name",
      header: "Client Name",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-full font-outfit text-[12px] font-semibold text-white"
            style={{ backgroundColor: row.original.avatarColor }}
          >
            {row.original.initials}
          </span>
          <div className="flex flex-col">
            <span className="font-semibold text-primary-navy-dark">
              {row.original.name}
            </span>
            <span className="text-xs text-info">ID: #{row.original.clientCode}</span>
          </div>
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: "residence",
      header: "Residence",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "careLevel",
      header: "Care Level",
      cell: ({ getValue }) => {
        const level = getValue<ClientCareLevel>();
        return <Tags variant={CARE_LEVEL_VARIANT[level]}>{level}</Tags>;
      },
    },
    {
      accessorKey: "dob",
      header: "DOB",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      id: "guardian",
      header: "Guardian",
      cell: ({ row }) => (
        <div className="flex flex-col">
          <span className="text-foreground">{row.original.guardianName}</span>
          <span className="text-xs text-info">{row.original.guardianPhone}</span>
        </div>
      ),
    },
    {
      accessorKey: "medsCount",
      header: "Meds",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<number>()} Meds</span>
      ),
    },
    {
      accessorKey: "compliance",
      header: "Compliance",
      cell: ({ getValue }) => {
        const value = getValue<ClientComplianceStatus>();
        return (
          <span
            className="flex items-center gap-1.5 font-outfit text-[12.5px] font-semibold"
            style={{ color: COMPLIANCE_COLOR[value] }}
          >
            <span
              className="size-1.5 rounded-full"
              style={{ backgroundColor: COMPLIANCE_COLOR[value] }}
            />
            {value}
          </span>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<ClientDirectoryStatus>();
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
              icon: <PencilIcon size={14} />,
              label: "Edit",
              onClick: () => onEdit(row.original),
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

export interface ClientsTableProps {
  data: ClientDirectoryRow[];
  loading?: boolean;
  onView: (client: ClientDirectoryRow) => void;
  onEdit: (client: ClientDirectoryRow) => void;
  onDelete: (client: ClientDirectoryRow) => void;
}

export default function ClientsTable({
  data,
  loading = false,
  onView,
  onEdit,
  onDelete,
}: ClientsTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [residenceFilter, setResidenceFilter] = useState<string>("all");
  const [careLevelFilter, setCareLevelFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(
    () => buildColumns(onView, onEdit, onDelete),
    [onView, onEdit, onDelete],
  );

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((client) => {
      const matchesSearch =
        !query ||
        client.name.toLowerCase().includes(query) ||
        client.clientCode.toLowerCase().includes(query) ||
        client.guardianName.toLowerCase().includes(query);
      const matchesResidence =
        residenceFilter === "all" || client.residence === residenceFilter;
      const matchesCareLevel =
        careLevelFilter === "all" || client.careLevel === careLevelFilter;
      const matchesStatus = statusFilter === "all" || client.status === statusFilter;
      return matchesSearch && matchesResidence && matchesCareLevel && matchesStatus;
    });
  }, [data, debouncedSearch, residenceFilter, careLevelFilter, statusFilter]);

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
        placeholder: "Search clients...",
      }}
      filters={
        <>
          <Select
            items={RESIDENCE_SELECT_ITEMS}
            value={residenceFilter}
            onValueChange={(value) => setResidenceFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[130px] md:min-w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Residences</SelectItem>
              <SelectItem value="Oak Haven">Oak Haven</SelectItem>
              <SelectItem value="Pine Crest">Pine Crest</SelectItem>
            </SelectContent>
          </Select>
          <Select
            items={CARE_LEVEL_SELECT_ITEMS}
            value={careLevelFilter}
            onValueChange={(value) => setCareLevelFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="Level 1">Level 1</SelectItem>
              <SelectItem value="Level 2">Level 2</SelectItem>
              <SelectItem value="Level 3">Level 3</SelectItem>
            </SelectContent>
          </Select>
          <Select
            items={STATUS_SELECT_ITEMS}
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[110px] md:min-w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">Any Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="On Leave">On Leave</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </>
      }
      onClearFilters={() => {
        setSearchInput("");
        setResidenceFilter("all");
        setCareLevelFilter("all");
        setStatusFilter("all");
      }}
    />
  );
}
