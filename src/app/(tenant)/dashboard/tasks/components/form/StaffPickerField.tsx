"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";

import FieldShell from "@/components/shared/form/FieldShell";
import SearchField from "@/components/shared/form/SearchField";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { TaskPersonOption } from "../../taskFormOptions";

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export interface StaffPickerFieldProps {
  options: TaskPersonOption[];
  value: string[];
  error?: string;
  onChange: (ids: string[], names: string[]) => void;
}

export default function StaffPickerField({ options, value, error, onChange }: StaffPickerFieldProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selected = options.filter((option) => value.includes(option.id));
  const filtered = options.filter(
    (option) => !value.includes(option.id) && option.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const addStaff = (person: TaskPersonOption) => {
    const nextIds = [...value, person.id];
    onChange(
      nextIds,
      nextIds.map((id) => options.find((option) => option.id === id)?.name ?? ""),
    );
    setQuery("");
    setOpen(false);
  };

  const removeStaff = (id: string) => {
    const nextIds = value.filter((v) => v !== id);
    onChange(
      nextIds,
      nextIds.map((nextId) => options.find((option) => option.id === nextId)?.name ?? ""),
    );
  };

  return (
    <FieldShell label="Assigned Staff" required error={error}>
      <div className="flex flex-col gap-2.5">
        {selected.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {selected.map((person) => (
              <span
                key={person.id}
                className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pr-2 pl-1"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[10px] font-bold text-secondary">
                  {initialsOf(person.name)}
                </span>
                <span className="font-outfit text-[12px] font-semibold text-primary-navy-dark">{person.name}</span>
                <button
                  type="button"
                  onClick={() => removeStaff(person.id)}
                  aria-label={`Remove ${person.name}`}
                  className="text-muted-foreground transition-colors hover:text-critical"
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        )}

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger nativeButton={false} render={<div className="w-full sm:w-[280px]" />}>
            <SearchField
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Add Staff"
            />
          </PopoverTrigger>
          <PopoverContent align="start" className="w-[var(--anchor-width)] max-h-[240px] overflow-y-auto p-1.5">
            {filtered.length === 0 ? (
              <div className="px-2.5 py-3 text-center font-outfit text-[12.5px] text-muted-foreground">
                No matches found
              </div>
            ) : (
              filtered.map((person) => (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => addStaff(person)}
                  className="flex w-full items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-left transition-colors hover:bg-muted"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[10px] font-bold text-secondary">
                    {initialsOf(person.name)}
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
                      {person.name}
                    </span>
                    <span className="font-outfit text-[11px] text-muted-foreground">{person.subtitle}</span>
                  </div>
                  <Plus size={13} className="ml-auto shrink-0 text-secondary" />
                </button>
              ))
            )}
          </PopoverContent>
        </Popover>
      </div>
    </FieldShell>
  );
}
