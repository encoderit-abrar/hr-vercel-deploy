"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";

import FieldShell from "@/components/shared/form/FieldShell";
import SearchField from "@/components/shared/form/SearchField";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { TRAINING_STAFF_DIRECTORY } from "../../trainingFormOptions";

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export interface StaffAssignPickerProps {
  value: string[];
  onChange: (ids: string[]) => void;
}

export default function StaffAssignPicker({ value, onChange }: StaffAssignPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selected = TRAINING_STAFF_DIRECTORY.filter((option) => value.includes(option.id));
  const filtered = TRAINING_STAFF_DIRECTORY.filter(
    (option) => !value.includes(option.id) && option.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <FieldShell label="Assign to Staff">
      <div className="flex flex-col gap-2.5">
        {selected.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {selected.map((person) => (
              <span key={person.id} className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pr-2 pl-1">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[10px] font-bold text-secondary">
                  {initialsOf(person.name)}
                </span>
                <span className="font-outfit text-[12px] font-semibold text-primary-navy-dark">{person.name}</span>
                <button
                  type="button"
                  onClick={() => onChange(value.filter((id) => id !== person.id))}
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
            <SearchField value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Add staff…" />
          </PopoverTrigger>
          <PopoverContent align="start" className="w-[var(--anchor-width)] max-h-[240px] overflow-y-auto p-1.5">
            {filtered.length === 0 ? (
              <div className="px-2.5 py-3 text-center font-outfit text-[12.5px] text-muted-foreground">No matches found</div>
            ) : (
              filtered.map((person) => (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => {
                    onChange([...value, person.id]);
                    setQuery("");
                    setOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-left transition-colors hover:bg-muted"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[10px] font-bold text-secondary">
                    {initialsOf(person.name)}
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{person.name}</span>
                    <span className="font-outfit text-[11px] text-muted-foreground">{person.role} · {person.residence}</span>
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
