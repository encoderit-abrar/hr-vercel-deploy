"use client";

import { ColumnDef } from "@tanstack/react-table";
import {
  Eye,
  EyeOff,
  FileSpreadsheet,
  FileText,
  FileType,
  MoreVertical,
  Pencil,
  Trash2,
  Users,
} from "lucide-react";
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
  DOCUMENT_CATEGORY_FILTER_OPTIONS,
  DOCUMENT_OWNER_FILTER_OPTIONS,
  DOCUMENT_TYPE_OPTIONS,
  type DocumentEntry,
  type DocumentFileType,
  type DocumentOwnerType,
  type DocumentVisibility,
} from "../data";

const FILE_ICONS: Record<DocumentFileType, typeof FileText> = {
  pdf: FileText,
  xlsx: FileSpreadsheet,
  docx: FileType,
};

const FILE_ICON_STYLES: Record<DocumentFileType, { bg: string; text: string }> = {
  pdf: { bg: "bg-critical-bg", text: "text-critical" },
  xlsx: { bg: "bg-success-bg", text: "text-success" },
  docx: { bg: "bg-secondary/10", text: "text-secondary" },
};

const OWNER_TYPE_VARIANT: Record<DocumentOwnerType, "info" | "cyan" | "purple" | "neutral"> = {
  Client: "info",
  Staff: "cyan",
  User: "purple",
  Other: "neutral",
};

const VISIBILITY_STYLES: Record<DocumentVisibility, { icon: typeof Eye; className: string }> = {
  Public: { icon: Eye, className: "text-success" },
  "Family Visible": { icon: Eye, className: "text-secondary" },
  "Team Only": { icon: Users, className: "text-muted-foreground" },
  Restricted: { icon: EyeOff, className: "text-critical" },
};

function DocumentRowActions({
  document,
  onView,
  onEdit,
  onDelete,
}: {
  document: DocumentEntry;
  onView: (document: DocumentEntry) => void;
  onEdit: (document: DocumentEntry) => void;
  onDelete: (document: DocumentEntry) => void;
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
              onView(document);
            }}
          >
            <Eye size={14} />
            View
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={(e) => {
              e.stopPropagation();
              onEdit(document);
            }}
          >
            <Pencil size={14} />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(document);
            }}
          >
            <Trash2 size={14} />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function buildColumns(
  onView: (document: DocumentEntry) => void,
  onEdit: (document: DocumentEntry) => void,
  onDelete: (document: DocumentEntry) => void,
): ColumnDef<DocumentEntry>[] {
  return [
    {
      accessorKey: "name",
      header: "Document Name",
      cell: ({ row }) => {
        const Icon = FILE_ICONS[row.original.fileType];
        const styles = FILE_ICON_STYLES[row.original.fileType];
        return (
          <div className="flex items-center gap-2.5">
            <IconBox bgColor={styles.bg} size="size-8 shrink-0 !rounded-[9px]" className={cn("pointer-events-none", styles.text)}>
              <Icon size={14} />
            </IconBox>
            <span className="font-semibold text-primary-navy-dark">{row.original.name}</span>
          </div>
        );
      },
      enableHiding: false,
    },
    {
      accessorKey: "ownerType",
      header: "Owner Type",
      cell: ({ getValue }) => {
        const ownerType = getValue<DocumentOwnerType>();
        return <Tags variant={OWNER_TYPE_VARIANT[ownerType]}>{ownerType}</Tags>;
      },
    },
    {
      accessorKey: "ownerName",
      header: "Owner Name",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "expiryDate",
      header: "Expiry Date",
      cell: ({ row }) => (
        <span className={row.original.expiryTone === "warning" ? "font-medium text-warning" : "text-foreground"}>
          {row.original.expiryDate ?? "—"}
        </span>
      ),
    },
    {
      accessorKey: "visibility",
      header: "Visibility",
      cell: ({ getValue }) => {
        const visibility = getValue<DocumentVisibility>();
        const { icon: Icon, className } = VISIBILITY_STYLES[visibility];
        return (
          <span className={cn("flex items-center gap-1.5", className)}>
            <Icon size={13} className="shrink-0" />
            {visibility}
          </span>
        );
      },
    },
    {
      accessorKey: "uploadedBy",
      header: "Uploaded By",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "uploadedDate",
      header: "Uploaded Date",
      cell: ({ getValue }) => <span className="text-foreground">{getValue<string>()}</span>,
    },
    {
      accessorKey: "restricted",
      header: "Status",
      cell: ({ getValue }) =>
        getValue<boolean>() ? (
          <Tags variant="danger" size="sm">
            Restricted
          </Tags>
        ) : (
          <span className="text-[#C3CCD6]">—</span>
        ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <DocumentRowActions document={row.original} onView={onView} onEdit={onEdit} onDelete={onDelete} />
      ),
      enableHiding: false,
    },
  ];
}

export interface DocumentRegistryTableProps {
  data: DocumentEntry[];
  loading?: boolean;
  totalCount: number;
  onView: (document: DocumentEntry) => void;
  onEdit: (document: DocumentEntry) => void;
  onDelete: (document: DocumentEntry) => void;
}

export default function DocumentRegistryTable({
  data,
  loading = false,
  totalCount,
  onView,
  onEdit,
  onDelete,
}: DocumentRegistryTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [ownerFilter, setOwnerFilter] = useState("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const columns = useMemo(() => buildColumns(onView, onEdit, onDelete), [onView, onEdit, onDelete]);

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((document) => {
      const matchesSearch =
        !query ||
        document.name.toLowerCase().includes(query) ||
        document.ownerName.toLowerCase().includes(query);
      const matchesType = typeFilter === "all" || document.fileType === typeFilter;
      const matchesCategory = categoryFilter === "all" || document.category === categoryFilter;
      const matchesOwner = ownerFilter === "all" || document.ownerType === ownerFilter;
      return matchesSearch && matchesType && matchesCategory && matchesOwner;
    });
  }, [data, debouncedSearch, typeFilter, categoryFilter, ownerFilter]);

  return (
    <FilterableTable
      title="Document Registry"
      subtitle={`${totalCount.toLocaleString()} documents across all owners`}
      columns={columns}
      data={filteredData}
      loading={loading}
      onRowClick={onView}
      search={{
        value: searchInput,
        onChange: setSearchInput,
        placeholder: "Search documents...",
      }}
      filters={
        <>
          <Select
            items={DOCUMENT_TYPE_OPTIONS}
            value={typeFilter}
            onValueChange={(value) => setTypeFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {DOCUMENT_TYPE_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={DOCUMENT_CATEGORY_FILTER_OPTIONS}
            value={categoryFilter}
            onValueChange={(value) => setCategoryFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[140px] md:min-w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {DOCUMENT_CATEGORY_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={DOCUMENT_OWNER_FILTER_OPTIONS}
            value={ownerFilter}
            onValueChange={(value) => setOwnerFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[130px] md:min-w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {DOCUMENT_OWNER_FILTER_OPTIONS.map((option) => (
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
        setTypeFilter("all");
        setCategoryFilter("all");
        setOwnerFilter("all");
      }}
    />
  );
}
