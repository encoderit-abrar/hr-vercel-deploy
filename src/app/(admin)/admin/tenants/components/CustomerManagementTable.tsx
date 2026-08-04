"use client";

import CalendarIcon from "@/components/icons/CalendarIcon";
import EyeIcon from "@/components/icons/EyeIcon";
import PencilIcon from "@/components/icons/PencilIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import AvatarCell from "@/components/shared/AvatarCell";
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
import { ColumnDef } from "@tanstack/react-table";
import { useMemo, useState } from "react";

type Customer = {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  tenantId: string;
  plan: "Enterprise" | "Professional" | "Standard";
  admin: string;
  users: number;
  status: "Active" | "Trial" | "Suspended";
  renewalDate: string;
};

const CUSTOMERS: Customer[] = [
  {
    id: "1",
    name: "Acme Corporation",
    initials: "AC",
    avatarBg: "bg-primary",
    tenantId: "TEN-000128",
    plan: "Enterprise",
    admin: "Sarah Johnson",
    users: 350,
    status: "Active",
    renewalDate: "Jun 11, 2024",
  },
  {
    id: "2",
    name: "Globex Industries",
    initials: "GI",
    avatarBg: "bg-accent-violet",
    tenantId: "TEN-000131",
    plan: "Professional",
    admin: "Michael Chen",
    users: 120,
    status: "Active",
    renewalDate: "Jun 8, 2024",
  },
  {
    id: "3",
    name: "Northwind Solutions",
    initials: "NS",
    avatarBg: "bg-secondary",
    tenantId: "TEN-000134",
    plan: "Standard",
    admin: "Elena Martinez",
    users: 8,
    status: "Trial",
    renewalDate: "Jun 5, 2024",
  },
  {
    id: "4",
    name: "Blue Dart Services",
    initials: "BD",
    avatarBg: "bg-warning",
    tenantId: "TEN-000140",
    plan: "Professional",
    admin: "James Carter",
    users: 64,
    status: "Active",
    renewalDate: "Jun 3, 2024",
  },
  {
    id: "5",
    name: "TechSphere LLC",
    initials: "TL",
    avatarBg: "bg-info",
    tenantId: "TEN-000145",
    plan: "Enterprise",
    admin: "Olivia Brown",
    users: 210,
    status: "Active",
    renewalDate: "May 30, 2024",
  },
  {
    id: "6",
    name: "Harborview Health",
    initials: "HH",
    avatarBg: "bg-tag-plan-builder",
    tenantId: "TEN-000151",
    plan: "Enterprise",
    admin: "David Kim",
    users: 95,
    status: "Suspended",
    renewalDate: "May 28, 2024",
  },
  {
    id: "7",
    name: "Riverside Care Group",
    initials: "RC",
    avatarBg: "bg-avatar-teal",
    tenantId: "TEN-000158",
    plan: "Professional",
    admin: "Grace Lee",
    users: 47,
    status: "Active",
    renewalDate: "May 22, 2024",
  },
  {
    id: "8",
    name: "Summit Partners",
    initials: "SP",
    avatarBg: "bg-avatar-rose",
    tenantId: "TEN-000163",
    plan: "Standard",
    admin: "Marcus Reed",
    users: 5,
    status: "Suspended",
    renewalDate: "May 15, 2024",
  },
];

const STATUS_VARIANT: Record<
  Customer["status"],
  "success" | "neutral" | "danger"
> = {
  Active: "success",
  Trial: "neutral",
  Suspended: "danger",
};

const PLAN_SELECT_ITEMS = {
  all: "All Plans",
  Enterprise: "Enterprise",
  Professional: "Professional",
  Standard: "Standard",
};

const STATUS_SELECT_ITEMS = {
  all: "All Statuses",
  Active: "Active",
  Trial: "Trial",
  Suspended: "Suspended",
};

const columns: ColumnDef<Customer>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <SortableHeader column={column}>Organization</SortableHeader>
    ),
    cell: ({ row }) => (
      <AvatarCell
        initials={row.original.initials}
        title={row.original.name}
        avatarBg={row.original.avatarBg}
      />
    ),
  },
  {
    accessorKey: "tenantId",
    header: "Tenant ID",
    cell: ({ getValue }) => (
      <span className="text-foreground">{getValue<string>()}</span>
    ),
  },
  {
    accessorKey: "plan",
    header: "Plan",
    cell: ({ getValue }) => (
      <span className="text-foreground">{getValue<string>()}</span>
    ),
  },
  {
    accessorKey: "admin",
    header: "Admin",
    cell: ({ getValue }) => (
      <span className="text-foreground">{getValue<string>()}</span>
    ),
  },
  {
    accessorKey: "users",
    header: "Users",
    cell: ({ getValue }) => (
      <span className="text-foreground">{getValue<number>()}</span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue<Customer["status"]>();
      return <Tags variant={STATUS_VARIANT[status]}>{status}</Tags>;
    },
  },
  {
    accessorKey: "renewalDate",
    header: "Renewal Date",
    cell: ({ getValue }) => (
      <span className="text-foreground">{getValue<string>()}</span>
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
            onClick: () => console.log("view", row.original.id),
          },
          {
            icon: <PencilIcon size={14} />,
            label: "Edit",
            onClick: () => console.log("edit", row.original.id),
          },
          {
            icon: <TrashIcon size={14} />,
            label: "Delete",
            tone: "danger",
            onClick: () => console.log("delete", row.original.id),
          },
        ]}
      />
    ),
  },
];

export default function CustomerManagementTable() {
  const [searchInput, setSearchInput] = useState("");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return CUSTOMERS.filter((customer) => {
      const matchesSearch =
        !query ||
        customer.name.toLowerCase().includes(query) ||
        customer.tenantId.toLowerCase().includes(query) ||
        customer.admin.toLowerCase().includes(query);
      const matchesPlan = planFilter === "all" || customer.plan === planFilter;
      const matchesStatus =
        statusFilter === "all" || customer.status === statusFilter;

      return matchesSearch && matchesPlan && matchesStatus;
    });
  }, [debouncedSearch, planFilter, statusFilter]);

  return (
    <FilterableTable
      columns={columns}
      data={filteredData}
      headerVariant="plain"
      shadow={false}
      search={{
        value: searchInput,
        onChange: setSearchInput,
        placeholder:
          "Search by organization name, tenant ID, or admin email....",
      }}
      filters={
        <>
          <Select
            items={PLAN_SELECT_ITEMS}
            value={planFilter}
            onValueChange={(value) => setPlanFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Plans</SelectItem>
              <SelectItem value="Enterprise">Enterprise</SelectItem>
              <SelectItem value="Professional">Professional</SelectItem>
              <SelectItem value="Standard">Standard</SelectItem>
            </SelectContent>
          </Select>

          <Select
            items={STATUS_SELECT_ITEMS}
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Trial">Trial</SelectItem>
              <SelectItem value="Suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>

          <button
            type="button"
            className="flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium text-info"
          >
            <CalendarIcon size={14} />
            May 12 - Jun 11, 2024
          </button>
        </>
      }
      onClearFilters={() => {
        setSearchInput("");
        setPlanFilter("all");
        setStatusFilter("all");
      }}
    />
  );
}
