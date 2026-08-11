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
  StaffCertificationStatus,
  StaffDirectoryRow,
  StaffDutyStatus,
  StaffTrainingStatus,
} from "../data";

const CERTIFICATION_VARIANT: Record<StaffCertificationStatus, "success" | "warning" | "danger"> = {
  Valid: "success",
  Expiring: "warning",
  Expired: "danger",
};

const CERTIFICATION_LABEL: Record<StaffCertificationStatus, string> = {
  Valid: "VALID",
  Expiring: "EXPIRING",
  Expired: "EXPIRED",
};

const TRAINING_VARIANT: Record<StaffTrainingStatus, "info" | "warning" | "neutral"> = {
  Complete: "info",
  "In Progress": "warning",
  "Not Started": "neutral",
};

const DUTY_VARIANT: Record<StaffDutyStatus, "success" | "warning"> = {
  Active: "success",
  "On Leave": "warning",
};

const ROLE_SELECT_ITEMS = {
  all: "All Roles",
  "Head Nurse": "Head Nurse",
  Caregiver: "Caregiver",
  "Facility Manager": "Facility Manager",
  "LPN Nurse": "LPN Nurse",
};

const RESIDENCE_SELECT_ITEMS = {
  all: "All Residences",
  "Oakwood Gardens": "Oakwood Gardens",
  "Pinecrest Assisted": "Pinecrest Assisted",
  "Multiple (2)": "Multiple (2)",
};

const STATUS_SELECT_ITEMS = {
  all: "Any Status",
  Active: "Active",
  "On Leave": "On Leave",
};

function buildColumns(
  onView: (staff: StaffDirectoryRow) => void,
  onEdit: (staff: StaffDirectoryRow) => void,
  onDelete: (staff: StaffDirectoryRow) => void,
): ColumnDef<StaffDirectoryRow>[] {
  return [
    {
      accessorKey: "name",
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
            <span className="font-semibold text-primary-navy-dark">
              {row.original.name}
            </span>
            <span className="text-xs text-info">{row.original.email}</span>
          </div>
        </div>
      ),
      enableHiding: false,
    },
    {
      id: "role",
      header: "Role / Position",
      cell: ({ row }) => (
        <div className="flex flex-col">
          <span className="text-foreground">{row.original.role}</span>
          <span className="text-xs text-muted-foreground">
            {row.original.employmentType}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "primaryResidence",
      header: "Primary Residence",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "certificationStatus",
      header: "Certification",
      cell: ({ row }) => {
        const status = row.original.certificationStatus;
        const label = row.original.certificationNote
          ? `${CERTIFICATION_LABEL[status]} (${row.original.certificationNote})`
          : CERTIFICATION_LABEL[status];
        return (
          <Tags variant={CERTIFICATION_VARIANT[status]} size="sm">
            {label}
          </Tags>
        );
      },
    },
    {
      accessorKey: "trainingStatus",
      header: "Training",
      cell: ({ getValue }) => {
        const status = getValue<StaffTrainingStatus>();
        return (
          <Tags variant={TRAINING_VARIANT[status]} size="sm">
            {status.toUpperCase()}
          </Tags>
        );
      },
    },
    {
      accessorKey: "dutyStatus",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<StaffDutyStatus>();
        return <Tags variant={DUTY_VARIANT[status]}>{status}</Tags>;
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

export interface StaffTableProps {
  data: StaffDirectoryRow[];
  loading?: boolean;
  onView: (staff: StaffDirectoryRow) => void;
  onEdit: (staff: StaffDirectoryRow) => void;
  onDelete: (staff: StaffDirectoryRow) => void;
}

export default function StaffTable({
  data,
  loading = false,
  onView,
  onEdit,
  onDelete,
}: StaffTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [residenceFilter, setResidenceFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(
    () => buildColumns(onView, onEdit, onDelete),
    [onView, onEdit, onDelete],
  );

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((staff) => {
      const matchesSearch =
        !query ||
        staff.name.toLowerCase().includes(query) ||
        staff.email.toLowerCase().includes(query) ||
        staff.staffCode.toLowerCase().includes(query);
      const matchesRole = roleFilter === "all" || staff.role === roleFilter;
      const matchesResidence =
        residenceFilter === "all" || staff.primaryResidence === residenceFilter;
      const matchesStatus = statusFilter === "all" || staff.dutyStatus === statusFilter;
      return matchesSearch && matchesRole && matchesResidence && matchesStatus;
    });
  }, [data, debouncedSearch, roleFilter, residenceFilter, statusFilter]);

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
        placeholder: "Search staff...",
      }}
      filters={
        <>
          <Select
            items={ROLE_SELECT_ITEMS}
            value={roleFilter}
            onValueChange={(value) => setRoleFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[130px] md:min-w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="Head Nurse">Head Nurse</SelectItem>
              <SelectItem value="Caregiver">Caregiver</SelectItem>
              <SelectItem value="Facility Manager">Facility Manager</SelectItem>
              <SelectItem value="LPN Nurse">LPN Nurse</SelectItem>
            </SelectContent>
          </Select>
          <Select
            items={RESIDENCE_SELECT_ITEMS}
            value={residenceFilter}
            onValueChange={(value) => setResidenceFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[130px] md:min-w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Residences</SelectItem>
              <SelectItem value="Oakwood Gardens">Oakwood Gardens</SelectItem>
              <SelectItem value="Pinecrest Assisted">Pinecrest Assisted</SelectItem>
              <SelectItem value="Multiple (2)">Multiple (2)</SelectItem>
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
            </SelectContent>
          </Select>
        </>
      }
      onClearFilters={() => {
        setSearchInput("");
        setRoleFilter("all");
        setResidenceFilter("all");
        setStatusFilter("all");
      }}
    />
  );
}
