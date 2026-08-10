"use client";

import { ChevronDown, X } from "lucide-react";
import type { ReactNode } from "react";

import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import FieldShell from "./FieldShell";

export interface MultiSelectOption {
  value: string;
  label: string;
}

export interface MultiSelectChipsProps {
  label?: ReactNode;
  required?: boolean;
  helperText?: ReactNode;
  error?: string;
  options: MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  maxChipsShown?: number;
  containerClassName?: string;
}

export default function MultiSelectChips({
  label,
  required,
  helperText,
  error,
  options,
  value,
  onChange,
  placeholder = "Add…",
  maxChipsShown = 3,
  containerClassName,
}: MultiSelectChipsProps) {
  const selectedOptions = options.filter((option) => value.includes(option.value));
  const visibleChips = selectedOptions.slice(0, maxChipsShown);
  const overflowCount = selectedOptions.length - visibleChips.length;

  const toggle = (optionValue: string) => {
    onChange(
      value.includes(optionValue)
        ? value.filter((v) => v !== optionValue)
        : [...value, optionValue],
    );
  };

  return (
    <FieldShell
      label={label}
      required={required}
      helperText={helperText}
      error={error}
      containerClassName={containerClassName}
    >
      <div
        className={cn(
          "flex min-h-[42px] flex-wrap items-center gap-1.5 rounded-[10px] border border-border bg-card px-2.5 py-2",
          error && "border-critical",
        )}
      >
        {visibleChips.map((option) => (
          <span
            key={option.value}
            className="flex items-center gap-1 rounded-full bg-secondary/10 px-2.5 py-1 font-outfit text-[12px] font-semibold text-secondary"
          >
            {option.label}
            <button
              type="button"
              onClick={() => toggle(option.value)}
              aria-label={`Remove ${option.label}`}
              className="rounded-full text-secondary/70 transition-colors hover:text-secondary"
            >
              <X size={12} />
            </button>
          </span>
        ))}

        {overflowCount > 0 && (
          <span className="font-outfit text-[12px] font-medium text-muted-foreground">
            +{overflowCount} more
          </span>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button
                type="button"
                className="flex items-center gap-1 rounded-full border border-dashed border-border px-2.5 py-1 font-outfit text-[12px] font-medium text-muted-foreground transition-colors hover:border-secondary/50 hover:text-secondary"
              />
            }
          >
            {placeholder}
            <ChevronDown size={12} />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="min-w-[200px]">
            {options.map((option) => (
              <DropdownMenuCheckboxItem
                key={option.value}
                checked={value.includes(option.value)}
                onCheckedChange={() => toggle(option.value)}
                onSelect={(event) => event.preventDefault()}
              >
                {option.label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </FieldShell>
  );
}
