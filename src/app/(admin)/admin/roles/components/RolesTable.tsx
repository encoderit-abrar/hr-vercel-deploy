"use client";

import { ShieldCheck } from "lucide-react";
import { ColumnDef } from "@tanstack/react-table";
import { useMemo, useState } from "react";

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
import { Switch } from "@/components/ui/switch";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { countEnabledPermissions, TOTAL_PERMISSION_COUNT, type Role } from "../data";

const TYPE_SELECT_ITEMS = {
  all: "All Types",
  staff: "Staff",
  user: "User",
};

const STATUS_SELECT_ITEMS = {
  all: "All Status",
  active: "Active",
  inactive: "Inactive",
};

function buildColumns(
  onEdit: (role: Role) => void,
  onDelete: (role: Role) => void,
  onToggleEnableAll: (role: Role, enabled: boolean) => void,
): ColumnDef<Role>[] {
  return [
    {
      accessorKey: "name",
      header: "Role",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-accent text-accent-foreground">
            <ShieldCheck size={16} />
          </span>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-primary-navy-dark">
                {row.original.name}
              </span>
              <Tags variant={row.original.type === "staff" ? "purple" : "info"} size="sm">
                {row.original.type === "staff" ? "Staff" : "User"}
              </Tags>
            </div>
            <span className="text-xs text-info">{row.original.description}</span>
          </div>
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: "userCount",
      header: "Users",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<number>()} users</span>
      ),
    },
    {
      id: "permissionsEnabled",
      header: "Permissions Enabled",
      cell: ({ row }) => {
        const role = row.original;
        if (role.type === "staff") {
          return (
            <Tags variant="purple" size="sm">
              Full Access (App)
            </Tags>
          );
        }
        const enabled = countEnabledPermissions(role.permissions);
        return (
          <span className="text-foreground">
            {enabled} of {TOTAL_PERMISSION_COUNT}
          </span>
        );
      },
    },
    {
      id: "enableAll",
      header: "Enable All",
      cell: ({ row }) => {
        const role = row.original;
        if (role.type === "staff") {
          return <span className="text-muted-foreground">—</span>;
        }
        const enabled = countEnabledPermissions(role.permissions);
        return (
          <Switch
            checked={enabled === TOTAL_PERMISSION_COUNT}
            onCheckedChange={(checked) => onToggleEnableAll(role, checked)}
          />
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <TableActionButtons
          actions={[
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

export interface RolesTableProps {
  data: Role[];
  onEdit: (role: Role) => void;
  onDelete: (role: Role) => void;
  onToggleEnableAll: (role: Role, enabled: boolean) => void;
}

export default function RolesTable({
  data,
  onEdit,
  onDelete,
  onToggleEnableAll,
}: RolesTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(
    () => buildColumns(onEdit, onDelete, onToggleEnableAll),
    [onEdit, onDelete, onToggleEnableAll],
  );

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((role) => {
      const matchesSearch =
        !query ||
        role.name.toLowerCase().includes(query) ||
        (role.description ?? "").toLowerCase().includes(query);
      const matchesType = typeFilter === "all" || role.type === typeFilter;
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" ? role.active : !role.active);

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [data, debouncedSearch, typeFilter, statusFilter]);

  return (
    <FilterableTable
      columns={columns}
      data={filteredData}
      onRowClick={onEdit}
      headerVariant="plain"
      shadow={false}
      search={{
        value: searchInput,
        onChange: setSearchInput,
        placeholder: "Search roles...",
      }}
      filters={
        <>
          <Select
            items={TYPE_SELECT_ITEMS}
            value={typeFilter}
            onValueChange={(value) => setTypeFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="staff">Staff</SelectItem>
              <SelectItem value="user">User</SelectItem>
            </SelectContent>
          </Select>

          <Select
            items={STATUS_SELECT_ITEMS}
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </>
      }
      onClearFilters={() => {
        setSearchInput("");
        setTypeFilter("all");
        setStatusFilter("all");
      }}
    />
  );
}

