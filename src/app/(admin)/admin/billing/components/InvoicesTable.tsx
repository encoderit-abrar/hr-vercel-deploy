"use client";

import DownloadIcon from "@/components/icons/DownloadIcon";
import EyeIcon from "@/components/icons/EyeIcon";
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
import { FilterIcon } from "lucide-react";
import { useMemo, useState } from "react";
import type { Invoice } from "../data";

const STATUS_VARIANT: Record<
  Invoice["status"],
  "success" | "neutral" | "danger" | "warning"
> = {
  Paid: "success",
  Pending: "neutral",
  Overdue: "warning",
  Failed: "danger",
};

const PLAN_SELECT_ITEMS = {
  all: "All Plan",
  Basic: "Basic",
  Standard: "Standard",
  Professional: "Professional",
  Enterprise: "Enterprise",
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function buildColumns(
  onView: (invoice: Invoice) => void,
  onDelete: (invoice: Invoice) => void,
  onDownload: (invoice: Invoice) => void,
): ColumnDef<Invoice>[] {
  return [
    {
      accessorKey: "invoiceId",
      header: ({ column }) => (
        <SortableHeader column={column}>Invoice ID</SortableHeader>
      ),
      cell: ({ getValue }) => (
        <span className="font-semibold text-a-link">{getValue<string>()}</span>
      ),
      enableHiding: false,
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
    },
    {
      accessorKey: "plan",
      header: "Plan",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "amount",
      header: "Amount",
      cell: ({ getValue }) => (
        <span className="text-foreground">
          {currencyFormatter.format(getValue<number>())}
        </span>
      ),
    },
    {
      accessorKey: "billingPeriod",
      header: "Billing Period",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "dueDate",
      header: "Due Date",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "status",
      header: "Payment Status",
      cell: ({ getValue }) => {
        const status = getValue<Invoice["status"]>();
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
              icon: <DownloadIcon size={15} />,
              label: "Download",
              onClick: () => onDownload(row.original),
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

export interface InvoicesTableProps {
  data: Invoice[];
  onView: (invoice: Invoice) => void;
  onDelete: (invoice: Invoice) => void;
  onDownload: (invoice: Invoice) => void;
}

export default function InvoicesTable({
  data,
  onView,
  onDelete,
  onDownload,
}: InvoicesTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [organizationFilter, setOrganizationFilter] = useState<string>("all");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(
    () => buildColumns(onView, onDelete, onDownload),
    [onView, onDelete, onDownload],
  );

  const organizationOptions = useMemo(() => {
    const unique = Array.from(new Set(data.map((invoice) => invoice.organization)));
    return {
      all: "All Organization",
      ...Object.fromEntries(unique.map((name) => [name, name])),
    };
  }, [data]);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((invoice) => {
      const matchesSearch =
        !query ||
        invoice.invoiceId.toLowerCase().includes(query) ||
        invoice.organization.toLowerCase().includes(query);
      const matchesOrganization =
        organizationFilter === "all" ||
        invoice.organization === organizationFilter;
      const matchesPlan = planFilter === "all" || invoice.plan === planFilter;

      return matchesSearch && matchesOrganization && matchesPlan;
    });
  }, [data, debouncedSearch, organizationFilter, planFilter]);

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
        placeholder: "Search invoices...",
      }}
      filters={
        <>
          <Select
            items={organizationOptions}
            value={organizationFilter}
            onValueChange={(value) => setOrganizationFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Organization</SelectItem>
              {Object.keys(organizationOptions)
                .filter((key) => key !== "all")
                .map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>

          <Select
            items={PLAN_SELECT_ITEMS}
            value={planFilter}
            onValueChange={(value) => setPlanFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Plan</SelectItem>
              <SelectItem value="Basic">Basic</SelectItem>
              <SelectItem value="Standard">Standard</SelectItem>
              <SelectItem value="Professional">Professional</SelectItem>
              <SelectItem value="Enterprise">Enterprise</SelectItem>
            </SelectContent>
          </Select>

          <button
            type="button"
            className="flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium text-info"
          >
            <FilterIcon size={14} />
            More Filters
          </button>
        </>
      }
      onClearFilters={() => {
        setSearchInput("");
        setOrganizationFilter("all");
        setPlanFilter("all");
      }}
    />
  );
}
