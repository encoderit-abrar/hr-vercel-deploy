import { useId, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import FieldShell from "./FieldShell";

export interface SegmentedFieldOption {
  value: string;
  label: ReactNode;
}

export interface SegmentedFieldProps {
  label?: ReactNode;
  required?: boolean;
  error?: string;
  helperText?: ReactNode;
  options: SegmentedFieldOption[];
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  name?: string;
  id?: string;
  containerClassName?: string;
  labelClassName?: string;
}

export default function SegmentedField({
  label,
  required,
  error,
  helperText,
  options,
  value,
  onChange,
  disabled,
  name,
  id,
  containerClassName,
  labelClassName,
}: SegmentedFieldProps) {
  const generatedId = useId();
  const groupId = id ?? generatedId;

  return (
    <FieldShell
      htmlFor={groupId}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
      disabled={disabled}
      containerClassName={containerClassName}
      labelClassName={labelClassName}
    >
      <div
        id={groupId}
        role="radiogroup"
        aria-invalid={Boolean(error)}
        className={cn(
          "flex w-full flex-wrap items-center gap-1 rounded-[10px] border border-border bg-muted/40 p-1 sm:inline-flex sm:w-auto sm:flex-nowrap",
          error && "border-critical",
        )}
      >
        {options.map((option) => {
          const isSelected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onChange?.(option.value)}
              className={cn(
                "rounded-[8px] px-3.5 py-1.5 font-outfit text-[13px] font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
                isSelected
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          );
        })}
        {name && <input type="hidden" name={name} value={value ?? ""} />}
      </div>
    </FieldShell>
  );
}
