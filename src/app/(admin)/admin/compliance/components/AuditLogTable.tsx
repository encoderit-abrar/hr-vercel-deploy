"use client";

import FilterableTable from "@/components/shared/FilterableTable";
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
import { CalendarIcon } from "lucide-react";
import { useMemo, useState } from "react";
import type { AuditLogEntry } from "../data";

const RESULT_VARIANT: Record<
  AuditLogEntry["result"],
  "success" | "danger"
> = {
  Success: "success",
  Failed: "danger",
};

const columns: ColumnDef<AuditLogEntry>[] = [
  {
    accessorKey: "time",
    header: "Time",
    cell: ({ getValue }) => (
      <span className="text-foreground">{getValue<string>()}</span>
    ),
  },
  {
    accessorKey: "actor",
    header: "Actor",
    cell: ({ getValue }) => (
      <span className="text-foreground">{getValue<string>()}</span>
    ),
  },
  {
    accessorKey: "action",
    header: "Action",
    cell: ({ getValue }) => (
      <span className="text-foreground">{getValue<string>()}</span>
    ),
  },
  {
    accessorKey: "ipAddress",
    header: "IP Address",
    cell: ({ getValue }) => (
      <span className="text-foreground">{getValue<string>()}</span>
    ),
  },
  {
    accessorKey: "result",
    header: "Result",
    cell: ({ getValue }) => {
      const result = getValue<AuditLogEntry["result"]>();
      return <Tags variant={RESULT_VARIANT[result]}>{result}</Tags>;
    },
  },
];

export interface AuditLogTableProps {
  data: AuditLogEntry[];
}

export default function AuditLogTable({ data }: AuditLogTableProps) {
  const [searchInput, setSearchInput] = useState("");
  const [actorFilter, setActorFilter] = useState<string>("all");
  const [actionFilter, setActionFilter] = useState<string>("all");
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const actorOptions = useMemo(
    () => Array.from(new Set(data.map((log) => log.actor))),
    [data],
  );
  const actionOptions = useMemo(
    () => Array.from(new Set(data.map((log) => log.action))),
    [data],
  );

  const actorItems = useMemo(
    () => ({
      all: "All Actors",
      ...Object.fromEntries(actorOptions.map((actor) => [actor, actor])),
    }),
    [actorOptions],
  );
  const actionItems = useMemo(
    () => ({
      all: "All Actions",
      ...Object.fromEntries(actionOptions.map((action) => [action, action])),
    }),
    [actionOptions],
  );

  const filteredData = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return data.filter((log) => {
      const matchesSearch =
        !query ||
        log.actor.toLowerCase().includes(query) ||
        log.action.toLowerCase().includes(query) ||
        log.ipAddress.toLowerCase().includes(query);
      const matchesActor = actorFilter === "all" || log.actor === actorFilter;
      const matchesAction =
        actionFilter === "all" || log.action === actionFilter;

      return matchesSearch && matchesActor && matchesAction;
    });
  }, [data, debouncedSearch, actorFilter, actionFilter]);

  return (
    <FilterableTable
      columns={columns}
      data={filteredData}
      headerVariant="plain"
      shadow={false}
      search={{
        value: searchInput,
        onChange: setSearchInput,
        placeholder: "Search audit logs...",
      }}
      filters={
        <>
          <Select
            items={actorItems}
            value={actorFilter}
            onValueChange={(value) => setActorFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[170px]">
              <SelectValue placeholder="Actor" />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Actors</SelectItem>
              {actorOptions.map((actor) => (
                <SelectItem key={actor} value={actor}>
                  {actor}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            items={actionItems}
            value={actionFilter}
            onValueChange={(value) => setActionFilter(value ?? "all")}
          >
            <SelectTrigger className="h-9 min-w-[120px] md:min-w-[170px]">
              <SelectValue placeholder="Action" />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              <SelectItem value="all">All Actions</SelectItem>
              {actionOptions.map((action) => (
                <SelectItem key={action} value={action}>
                  {action}
                </SelectItem>
              ))}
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
        setActorFilter("all");
        setActionFilter("all");
      }}
    />
  );
}
