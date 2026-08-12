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
import type { UserAccessStatus, UserDirectoryRow } from "../data";
import { ROLE_OPTIONS } from "../formSchema";

const STATUS_VARIANT: Record<UserAccessStatus, "success" | "warning" | "neutral"> = {
  Active: "success",
  Pending: "warning",
  Inactive: "neutral",
};

const ROLE_SELECT_ITEMS: Record<string, string> = {
  all: "All Roles",
  ...Object.fromEntries(ROLE_OPTIONS.map((option) => [option.value, option.label])),
};

const STATUS_SELECT_ITEMS = {
  all: "All Statuses",
  Active: "Active",
  Pending: "Pending",
  Inactive: "Inactive",
};

function AccessIcon({ granted }: { granted: boolean }) {
  return (
    <span
      className={
        granted
          ? "flex size-6 items-center justify-center rounded-full bg-success-bg text-success"
          : "flex size-6 items-center justify-center rounded-full bg-muted text-muted-foreground"
      }
    >
      {granted ? <Check size={13} /> : <X size={13} />}
    </span>
  );
}

function UserRowActions({
  user,
  onEdit,
  onDelete,
}: {
  user: UserDirectoryRow;
  onEdit: (user: UserDirectoryRow) => void;
  onDelete: (user: UserDirectoryRow) => void;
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
              onEdit(user);
            }}
          >
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(user);
            }}
          >
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function buildColumns(
  onEdit: (user: UserDirectoryRow) => void,
  onDelete: (user: UserDirectoryRow) => void,
): ColumnDef<UserDirectoryRow>[] {
  return [
    {
      accessorKey: "name",
      header: "User Name",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-full font-outfit text-[12px] font-semibold text-white"
            style={{ backgroundColor: row.original.avatarColor }}
          >
            {row.original.initials}
          </span>
          <span className="font-semibold text-primary-navy-dark">{row.original.name}</span>
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ getValue }) => <Tags variant="info">{getValue<string>()}</Tags>,
    },
    {
      accessorKey: "residenceAccess",
      header: "Residence Access",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string[]>().join(", ") || "—"}</span>
      ),
    },
    {
      accessorKey: "webAccess",
      header: "Web",
      cell: ({ getValue }) => (
        <div className="flex justify-center">
          <AccessIcon granted={getValue<boolean>()} />
        </div>
      ),
    },
    {
      accessorKey: "mobileAccess",
      header: "Mobile",
      cell: ({ getValue }) => (
        <div className="flex justify-center">
          <AccessIcon granted={getValue<boolean>()} />
        </div>
      ),
    },
    {
      accessorKey: "twoFactorEnabled",
      header: "2FA",
      cell: ({ getValue }) => (
        <Tags variant={getValue<boolean>() ? "success" : "neutral"} size="sm">
          {getValue<boolean>() ? "Enabled" : "Disabled"}
        </Tags>
      ),
    },
    {
      accessorKey: "lastLogin",
      header: "Last Login",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string | null>() ?? "Never"}</span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<UserAccessStatus>();
        return <Tags variant={STATUS_VARIANT[status]}>{status}</Tags>;
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => <UserRowActions user={row.original} onEdit={onEdit} onDelete={onDelete} />,
      enableHiding: false,
    },
  ];
}

export interface UsersTableProps {
  data: UserDirectoryRow[];
  loading?: boolean;
  onView: (user: UserDirectoryRow) => void;
  onEdit: (user: UserDirectoryRow) => void;
  onDelete: (user: UserDirectoryRow) => void;
}

export default function UsersTable({ data, loading = false, onView, onEdit, onDelete }: UsersTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(() => buildColumns(onEdit, onDelete), [onEdit, onDelete]);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((user) => {
      const matchesSearch =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);
      const matchesRole = roleFilter === "all" || user.role === roleFilter;
      const matchesStatus = statusFilter === "all" || user.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [data, debouncedSearch, roleFilter, statusFilter]);

  return (
    <FilterableTable
      title="User Directory"
      badge={
        <span className="rounded-full bg-muted px-2.5 py-1 font-outfit text-[11px] font-semibold text-muted-foreground">
          {data.length.toLocaleString()} users
        </span>
      }
      columns={columns}
      data={filteredData}
      loading={loading}
      onRowClick={onView}
      search={{
        value: searchInput,
        onChange: setSearchInput,
        placeholder: "Search users by name, email...",
      }}
      filters={
        <>
          <Select
            items={ROLE_SELECT_ITEMS}
            value={roleFilter}
            onValueChange={(value) => setRoleFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[130px] md:min-w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Roles</SelectItem>
              {ROLE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={STATUS_SELECT_ITEMS}
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[130px] md:min-w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </>
      }
      onClearFilters={() => {
        setSearchInput("");
        setRoleFilter("all");
        setStatusFilter("all");
      }}
    />
  );
}
