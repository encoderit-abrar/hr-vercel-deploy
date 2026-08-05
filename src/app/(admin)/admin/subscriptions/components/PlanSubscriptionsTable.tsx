"use client";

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
import { ColumnDef } from "@tanstack/react-table";
import { useMemo, useState } from "react";
import type { PlanSubscription } from "../data";

const STATUS_VARIANT: Record<
  PlanSubscription["status"],
  "success" | "neutral" | "danger"
> = {
  Active: "success",
  Trial: "neutral",
  Suspended: "danger",
};

const PLAN_SELECT_ITEMS = {
  all: "All Plans",
  Basic: "Basic",
  Standard: "Standard",
  Professional: "Professional",
  Enterprise: "Enterprise",
};

const BILLING_CYCLE_SELECT_ITEMS = {
  all: "Billing Cycle",
  Monthly: "Monthly",
  Yearly: "Yearly",
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

function buildColumns(
  onView: (row: PlanSubscription) => void,
  onEdit: (row: PlanSubscription) => void,
  onDelete: (row: PlanSubscription) => void,
): ColumnDef<PlanSubscription>[] {
  return [
    {
      accessorKey: "plan",
      header: "Plan",
      cell: ({ getValue }) => (
        <span className="font-medium text-foreground">
          {getValue<string>()}
        </span>
      ),
      enableHiding: false,
    },
    {
      accessorKey: "billingCycle",
      header: "Billing Cycle",
      cell: ({ getValue }) => (
        <span className="text-foreground">{getValue<string>()}</span>
      ),
    },
    {
      id: "seats",
      header: "Seats",
      cell: ({ row }) => {
        const { seatsUsed, seatsTotal } = row.original;
        return (
          <span className="text-foreground">
            {seatsUsed.toLocaleString()} /{" "}
            {seatsTotal ? seatsTotal.toLocaleString() : "Unlimited"}
          </span>
        );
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
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<PlanSubscription["status"]>();
        return <Tags variant={STATUS_VARIANT[status]}>{status}</Tags>;
      },
    },
    {
      accessorKey: "mrr",
      header: "MRR",
      cell: ({ getValue }) => (
        <span className="text-foreground">
          {currencyFormatter.format(getValue<number>())}
        </span>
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

export interface PlanSubscriptionsTableProps {
  data: PlanSubscription[];
  onView: (row: PlanSubscription) => void;
  onEdit: (row: PlanSubscription) => void;
  onDelete: (row: PlanSubscription) => void;
}

export default function PlanSubscriptionsTable({
  data,
  onView,
  onEdit,
  onDelete,
}: PlanSubscriptionsTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const [billingCycleFilter, setBillingCycleFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(
    () => buildColumns(onView, onEdit, onDelete),
    [onView, onEdit, onDelete],
  );

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((row) => {
      const matchesSearch =
        !query ||
        row.plan.toLowerCase().includes(query) ||
        row.billingCycle.toLowerCase().includes(query);
      const matchesPlan = planFilter === "all" || row.plan === planFilter;
      const matchesBillingCycle =
        billingCycleFilter === "all" || row.billingCycle === billingCycleFilter;

      return matchesSearch && matchesPlan && matchesBillingCycle;
    });
  }, [data, debouncedSearch, planFilter, billingCycleFilter]);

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
        placeholder: "Search by plan, billing cycle or MRR....",
      }}
      filters={
        <>
          <Select
            items={PLAN_SELECT_ITEMS}
            value={planFilter}
            onValueChange={(value) => setPlanFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[170px]">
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
            items={BILLING_CYCLE_SELECT_ITEMS}
            value={billingCycleFilter}
            onValueChange={(value) => setBillingCycleFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">Billing Cycle</SelectItem>
              <SelectItem value="Monthly">Monthly</SelectItem>
              <SelectItem value="Yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
        </>
      }
      onClearFilters={() => {
        setSearchInput("");
        setPlanFilter("all");
        setBillingCycleFilter("all");
      }}
    />
  );
}
