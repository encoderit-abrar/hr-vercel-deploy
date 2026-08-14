"use client";

import { CheckCircle2, Plus, X } from "lucide-react";
import { useState } from "react";

import FieldShell from "@/components/shared/form/FieldShell";
import SearchField from "@/components/shared/form/SearchField";
import Tags from "@/components/shared/Tags";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export interface PersonPickerOption {
  id: string;
  name: string;
  subtitle: string;
}

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export interface PersonPickerProps {
  label: string;
  placeholder: string;
  options: PersonPickerOption[];
  value: string[];
  onChange: (ids: string[]) => void;
  multiple?: boolean;
}

export default function PersonPicker({ label, placeholder, options, value, onChange, multiple = false }: PersonPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selected = options.filter((option) => value.includes(option.id));
  const filtered = options.filter(
    (option) => !value.includes(option.id) && option.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const select = (id: string) => {
    onChange(multiple ? [...value, id] : [id]);
    setQuery("");
    setOpen(false);
  };

  const remove = (id: string) => onChange(value.filter((v) => v !== id));

  if (!multiple && selected.length > 0) {
    const person = selected[0];
    return (
      <FieldShell label={label}>
        <div className="flex items-center gap-3 rounded-[10px] border border-border bg-card p-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[12px] font-bold text-secondary">
            {initialsOf(person.name)}
          </span>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-outfit text-[13.5px] font-semibold text-primary-navy-dark">{person.name}</span>
            <span className="font-outfit text-[11.5px] text-muted-foreground">{person.subtitle}</span>
          </div>
          <Tags variant="success" size="sm" icon={<CheckCircle2 size={11} />}>Selected</Tags>
          <button
            type="button"
            onClick={() => remove(person.id)}
            aria-label={`Change ${label}`}
            className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X size={14} />
          </button>
        </div>
      </FieldShell>
    );
  }

  return (
    <FieldShell label={label}>
      <div className="flex flex-col gap-2.5">
        {multiple && selected.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {selected.map((person) => (
              <span key={person.id} className="flex items-center gap-2 rounded-full border border-border bg-card py-1 pr-2 pl-1">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[10px] font-bold text-secondary">
                  {initialsOf(person.name)}
                </span>
                <span className="font-outfit text-[12px] font-semibold text-primary-navy-dark">{person.name}</span>
                <button
                  type="button"
                  onClick={() => remove(person.id)}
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
          <PopoverTrigger nativeButton={false} render={<div className="w-full" />}>
            <SearchField value={query} onChange={(e) => setQuery(e.target.value)} placeholder={placeholder} />
          </PopoverTrigger>
          <PopoverContent align="start" className="w-[var(--anchor-width)] max-h-[240px] overflow-y-auto p-1.5">
            {filtered.length === 0 ? (
              <div className="px-2.5 py-3 text-center font-outfit text-[12.5px] text-muted-foreground">No matches found</div>
            ) : (
              filtered.map((person) => (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => select(person.id)}
                  className="flex w-full items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-left transition-colors hover:bg-muted"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[10px] font-bold text-secondary">
                    {initialsOf(person.name)}
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{person.name}</span>
                    <span className="font-outfit text-[11px] text-muted-foreground">{person.subtitle}</span>
                  </div>
                  {multiple && <Plus size={13} className="ml-auto shrink-0 text-secondary" />}
                </button>
              ))
            )}
          </PopoverContent>
        </Popover>
      </div>
    </FieldShell>
  );
}
