"use client";

import DownloadIcon from "@/components/icons/DownloadIcon";
import EyeIcon from "@/components/icons/EyeIcon";
import Card from "@/components/shared/Card";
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
import type { Invoice, InvoiceStatus, SubscriptionDetails } from "../data";

const STATUS_VARIANT: Record<InvoiceStatus, "success" | "neutral" | "warning"> =
  {
    Paid: "success",
    Pending: "neutral",
    Overdue: "warning",
  };

const STATUS_SELECT_ITEMS = {
  all: "All Statuses",
  Paid: "Paid",
  Pending: "Pending",
  Overdue: "Overdue",
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function buildColumns(
  onView: (invoice: Invoice) => void,
  onDownload: (invoice: Invoice) => void,
): ColumnDef<Invoice>[] {
  return [
    {
      accessorKey: "invoiceId",
      header: ({ column }) => (
        <SortableHeader column={column}>Invoice ID</SortableHeader>
      ),
      cell: ({ getValue }) => (
        <span className="font-semibold text-secondary">
          {getValue<string>()}
        </span>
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
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<InvoiceStatus>();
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
          ]}
        />
      ),
      enableHiding: false,
    },
  ];
}

export interface BillingInvoicesTabProps {
  subscription: SubscriptionDetails;
  invoices: Invoice[];
}

export default function BillingInvoicesTab({
  subscription,
  invoices,
}: BillingInvoicesTabProps) {
  const [searchInput, setSearchInput] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(() => buildColumns(() => {}, () => {}), []);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return invoices.filter((invoice) => {
      const matchesSearch =
        !query || invoice.invoiceId.toLowerCase().includes(query);
      const matchesStatus =
        statusFilter === "all" || invoice.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [invoices, debouncedSearch, statusFilter]);

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-5">
      <Card padding="p-6" shadow={false} className="gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
            Billing & Invoices
          </h3>
          <p className="text-[13px] text-info">
            Your current plan and past invoices.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-muted-foreground">
              Current Plan
            </span>
            <span className="text-[15px] font-semibold text-foreground">
              {subscription.plan}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-muted-foreground">Status</span>
            <Tags
              variant={subscription.status === "Active" ? "success" : "warning"}
              className="w-fit"
            >
              {subscription.status}
            </Tags>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-muted-foreground">
              Amount / {subscription.billingCycle === "Monthly" ? "mo" : "yr"}
            </span>
            <span className="text-[15px] font-semibold text-foreground">
              {currencyFormatter.format(subscription.amount)}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[12px] text-muted-foreground">
              Renewal Date
            </span>
            <span className="text-[15px] font-semibold text-foreground">
              {subscription.renewalDate}
            </span>
          </div>
        </div>
      </Card>

      <FilterableTable
        title="Invoice History"
        subtitle={`${invoices.length} invoices`}
        columns={columns}
        data={filteredData}
        search={{
          value: searchInput,
          onChange: setSearchInput,
          placeholder: "Search invoices...",
        }}
        filters={
          <Select
            items={STATUS_SELECT_ITEMS}
            value={statusFilter}
            onValueChange={(value) => setStatusFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Paid">Paid</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        }
        onClearFilters={() => {
          setSearchInput("");
          setStatusFilter("all");
        }}
      />
    </div>
  );
}
