"use client";

import { CheckCircle2, X } from "lucide-react";
import { useState } from "react";

import FieldShell from "@/components/shared/form/FieldShell";
import SearchField from "@/components/shared/form/SearchField";
import Tags from "@/components/shared/Tags";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import type { AppointmentClientOption } from "../../data";

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export interface ClientPickerFieldProps {
  label?: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  options: AppointmentClientOption[];
  value?: string;
  onSelect: (client: AppointmentClientOption | null) => void;
}

export default function ClientPickerField({
  label = "Client / Family Member",
  required,
  error,
  helperText,
  options,
  value,
  onSelect,
}: ClientPickerFieldProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selected = options.find((option) => option.id === value) ?? null;
  const filtered = options.filter((option) => option.name.toLowerCase().includes(query.trim().toLowerCase()));

  if (selected) {
    return (
      <FieldShell label={label} required={required} error={error} helperText={helperText}>
        <div className="flex items-center gap-3 rounded-[10px] border border-border bg-card p-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[12px] font-bold text-secondary">
            {initialsOf(selected.name)}
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
              {selected.name}
            </span>
            <span className="font-outfit text-[11.5px] text-muted-foreground">
              Client · #{selected.code}
            </span>
          </div>
          <Tags variant="success" size="sm" icon={<CheckCircle2 size={11} />}>
            Selected
          </Tags>
          <button
            type="button"
            onClick={() => {
              onSelect(null);
              setQuery("");
            }}
            aria-label="Change client"
            className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X size={14} />
          </button>
        </div>
      </FieldShell>
    );
  }

  return (
    <FieldShell
      label={label}
      required={required}
      error={error}
      helperText={helperText ?? "Type to search clients or family contacts"}
    >
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<div className="w-full" />}>
          <SearchField
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            placeholder="Search clients or family contacts..."
            containerClassName={cn(error && "[&_input]:border-critical")}
          />
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-[var(--anchor-width)] max-h-[260px] overflow-y-auto p-1.5"
        >
          {filtered.length === 0 ? (
            <div className="px-2.5 py-3 text-center font-outfit text-[12.5px] text-muted-foreground">
              No matching clients found
            </div>
          ) : (
            filtered.map((client) => (
              <button
                key={client.id}
                type="button"
                onClick={() => {
                  onSelect(client);
                  setQuery("");
                  setOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-left transition-colors hover:bg-muted"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[10px] font-bold text-secondary">
                  {initialsOf(client.name)}
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
                    {client.name}
                  </span>
                  <span className="font-outfit text-[11px] text-muted-foreground">
                    #{client.code} · {client.residence}
                  </span>
                </div>
              </button>
            ))
          )}
        </PopoverContent>
      </Popover>
    </FieldShell>
  );
}
