"use client";

import { ColumnDef } from "@tanstack/react-table";
import { MoreVertical, Package, User } from "lucide-react";
import { useMemo, useState } from "react";

import FilterableTable from "@/components/shared/FilterableTable";
import IconBox from "@/components/shared/IconBox";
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
import { cn } from "@/lib/utils";
import {
  INVENTORY_CATEGORY_OPTIONS,
  INVENTORY_RESIDENCE_OPTIONS,
  INVENTORY_STOCK_STATUS_OPTIONS,
  type InventoryCategory,
  type InventoryItem,
  type InventoryStockStatus,
} from "../data";

const CATEGORY_VARIANT: Record<InventoryCategory, "info" | "danger" | "success" | "cyan" | "neutral"> = {
  PPE: "info",
  Medication: "danger",
  Food: "success",
  Hygiene: "cyan",
  Cleaning: "neutral",
};

const STATUS_VARIANT: Record<InventoryStockStatus, "success" | "warning" | "danger"> = {
  "In Stock": "success",
  "Low Stock": "warning",
  Expired: "danger",
};

const REMARK_VARIANT: Record<string, "warning" | "danger" | "purple" | "info"> = {
  "Order Placed": "info",
  "Restock Required": "warning",
  "Disposal Required": "danger",
  "Quality Check": "purple",
};

function InventoryRowActions({
  item,
  onEdit,
  onDelete,
}: {
  item: InventoryItem;
  onEdit: (item: InventoryItem) => void;
  onDelete: (item: InventoryItem) => void;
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
              onEdit(item);
            }}
          >
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(item);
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
  onEdit: (item: InventoryItem) => void,
  onDelete: (item: InventoryItem) => void,
): ColumnDef<InventoryItem>[] {
  return [
    {
      accessorKey: "name",
      header: "Item Name",
      cell: ({ row }) => (
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-primary-navy-dark">{row.original.name}</span>
          <span className="text-xs text-info">{row.original.lotOrBatch}</span>
          {row.original.remarkType === "Client Specific" && row.original.assignedClientName && (
            <Tags variant="purple" size="sm" icon={<User size={11} />} className="mt-0.5 w-fit truncate">
              Client: {row.original.assignedClientName}
            </Tags>
          )}
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ getValue }) => {
        const category = getValue<InventoryCategory>();
        return <Tags variant={CATEGORY_VARIANT[category]}>{category}</Tags>;
      },
    },
    {
      accessorKey: "residence",
      header: "Residence",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "quantity",
      header: "Quantity",
      cell: ({ row }) => (
        <span
          className={cn(
            "font-semibold",
            row.original.status === "Expired"
              ? "text-critical"
              : row.original.status === "Low Stock"
                ? "text-warning"
                : "text-foreground",
          )}
        >
          {row.original.quantity}
        </span>
      ),
    },
    {
      accessorKey: "unit",
      header: "Unit",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "threshold",
      header: "Threshold",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<number | null>() ?? "—"}</span>,
    },
    {
      accessorKey: "expiryDate",
      header: "Expiry",
      cell: ({ row }) => (
        <span className={row.original.status === "Expired" ? "font-medium text-critical" : "text-foreground"}>
          {row.original.expiryDate ?? "—"}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue<InventoryStockStatus>();
        return <Tags variant={STATUS_VARIANT[status]}>{status}</Tags>;
      },
    },
    {
      accessorKey: "remark",
      header: "Remark",
      cell: ({ getValue }) => {
        const remark = getValue<string | null>();
        if (!remark) return <span className="text-[#C3CCD6]">—</span>;
        return <Tags variant={REMARK_VARIANT[remark] ?? "neutral"}>{remark}</Tags>;
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <InventoryRowActions item={row.original} onEdit={onEdit} onDelete={onDelete} />
      ),
      enableHiding: false,
    },
  ];
}

export interface InventoryTableProps {
  data: InventoryItem[];
  loading?: boolean;
  onView: (item: InventoryItem) => void;
  onEdit: (item: InventoryItem) => void;
  onDelete: (item: InventoryItem) => void;
}

export default function InventoryTable({ data, loading = false, onView, onEdit, onDelete }: InventoryTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [residenceFilter, setResidenceFilter] = useState("all");
  const [stockStatusFilter, setStockStatusFilter] = useState("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(() => buildColumns(onEdit, onDelete), [onEdit, onDelete]);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((item) => {
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.lotOrBatch.toLowerCase().includes(query);
      const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
      const matchesResidence = residenceFilter === "all" || item.residence === residenceFilter;
      const matchesStockStatus = stockStatusFilter === "all" || item.status === stockStatusFilter;
      return matchesSearch && matchesCategory && matchesResidence && matchesStockStatus;
    });
  }, [data, debouncedSearch, categoryFilter, residenceFilter, stockStatusFilter]);

  return (
    <FilterableTable
      title="Inventory Stock Registry"
      titleIcon={
        <IconBox bgColor="bg-secondary/10" size="size-8 shrink-0 !rounded-[10px]" className="pointer-events-none text-secondary">
          <Package size={15} />
        </IconBox>
      }
      badge={
        <span className="rounded-full bg-muted px-2.5 py-1 font-outfit text-[11px] font-semibold text-muted-foreground">
          {data.length.toLocaleString()} items
        </span>
      }
      columns={columns}
      data={filteredData}
      loading={loading}
      onRowClick={onView}
      rowClassName={(item) =>
        item.status === "Expired" ? "bg-[#FDF4F1] dark:bg-[#3b1b1b]/40 hover:bg-[#FDF4F1] dark:hover:bg-[#3b1b1b]/40" : ""
      }
      search={{
        value: searchInput,
        onChange: setSearchInput,
        placeholder: "Search items by name, lot, or batch number...",
      }}
      filters={
        <>
          <Select
            items={INVENTORY_CATEGORY_OPTIONS}
            value={categoryFilter}
            onValueChange={(value) => setCategoryFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {INVENTORY_CATEGORY_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={INVENTORY_RESIDENCE_OPTIONS}
            value={residenceFilter}
            onValueChange={(value) => setResidenceFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {INVENTORY_RESIDENCE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={INVENTORY_STOCK_STATUS_OPTIONS}
            value={stockStatusFilter}
            onValueChange={(value) => setStockStatusFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[130px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {INVENTORY_STOCK_STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </>
      }
      onClearFilters={() => {
        setSearchInput("");
        setCategoryFilter("all");
        setResidenceFilter("all");
        setStockStatusFilter("all");
      }}
    />
  );
}
