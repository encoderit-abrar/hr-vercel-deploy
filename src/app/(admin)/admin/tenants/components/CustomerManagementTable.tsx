"use client";

import EyeIcon from "@/components/icons/EyeIcon";
import PencilIcon from "@/components/icons/PencilIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import AvatarCell from "@/components/shared/AvatarCell";
import DateFilterField from "@/components/shared/DateFilterField";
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
import { endOfDay, isWithinInterval, startOfDay } from "date-fns";
import { useMemo, useState } from "react";
import type { DateRange } from "react-day-picker";
import type { Customer } from "../data";

function parseDisplayDate(display: string): Date | undefined {
  const parsed = new Date(display);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

const STATUS_VARIANT: Record<
  Customer["status"],
  "success" | "neutral" | "danger" | "warning"
> = {
  Active: "success",
  Trial: "neutral",
  Pending: "warning",
  Suspended: "danger",
};

const PLAN_SELECT_ITEMS = {
  all: "All Plans",
  Basic: "Basic",
  Standard: "Standard",
  Professional: "Professional",
  Enterprise: "Enterprise",
};

const STATUS_SELECT_ITEMS = {
  all: "All Statuses",
  Active: "Active",
  Trial: "Trial",
  Pending: "Pending",
  Suspended: "Suspended",
};

function buildColumns(
  onView: (customer: Customer) => void,
  onEdit: (customer: Customer) => void,
  onDelete: (customer: Customer) => void,
): ColumnDef<Customer>[] {
  return [
    {
      accessorKey: "name",
      header: ({ column }) => (
        <SortableHeader column={column}>Organization</SortableHeader>
      ),
      cell: ({ row }) => (
        <AvatarCell
          initials={row.original.initials}
          title={row.original.name}
        />
      ),
      enableHiding: false,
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

export interface CustomerManagementTableProps {
  data: Customer[];
  onView: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export default function CustomerManagementTable({
  data,
  onView,
  onEdit,
  onDelete,
}: CustomerManagementTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [renewalDateRange, setRenewalDateRange] = useState<DateRange | undefined>();
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(
    () => buildColumns(onView, onEdit, onDelete),
    [onView, onEdit, onDelete],
  );

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((customer) => {
      const matchesSearch =
        !query ||
        customer.name.toLowerCase().includes(query) ||
        customer.tenantId.toLowerCase().includes(query) ||
        customer.admin.toLowerCase().includes(query);
      const matchesPlan = planFilter === "all" || customer.plan === planFilter;
      const matchesStatus =
        statusFilter === "all" || customer.status === statusFilter;

      let matchesDateRange = true;
      if (renewalDateRange?.from) {
        const renewalDate = parseDisplayDate(customer.renewalDate);
        matchesDateRange = renewalDate
          ? isWithinInterval(renewalDate, {
              start: startOfDay(renewalDateRange.from),
              end: endOfDay(renewalDateRange.to ?? renewalDateRange.from),
            })
          : false;
      }

      return matchesSearch && matchesPlan && matchesStatus && matchesDateRange;
    });
  }, [data, debouncedSearch, planFilter, statusFilter, renewalDateRange]);

  return (
    <FilterableTable
      columns={columns}
      data={filteredData}
      onRowClick={onView}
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
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[170px] ">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Plans</SelectItem>
              <SelectItem value="Basic">Basic</SelectItem>
              <SelectItem value="Standard">Standard</SelectItem>
              <SelectItem value="Professional">Professional</SelectItem>
              <SelectItem value="Enterprise">Enterprise</SelectItem>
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
              <SelectItem value="Trial">Trial</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>

          <DateFilterField
            mode="range"
            value={renewalDateRange}
            onChange={setRenewalDateRange}
            placeholder="Renewal date"
          />
        </>
      }
      onClearFilters={() => {
        setSearchInput("");
        setPlanFilter("all");
        setStatusFilter("all");
        setRenewalDateRange(undefined);
      }}
    />
  );
}
