"use client";

import { useId, type ReactNode } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import FieldShell from "./FieldShell";

export interface SelectFieldOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectFieldProps {
  label?: ReactNode;
  required?: boolean;
  error?: string;
  helperText?: ReactNode;
  labelAction?: ReactNode;
  placeholder?: string;
  options: SelectFieldOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  name?: string;
  id?: string;
  containerClassName?: string;
  labelClassName?: string;
  triggerClassName?: string;
}

export default function SelectField({
  label,
  required,
  error,
  helperText,
  labelAction,
  placeholder = "Select an option",
  options,
  value,
  defaultValue,
  onValueChange,
  disabled,
  name,
  id,
  containerClassName,
  labelClassName,
  triggerClassName,
}: SelectFieldProps) {
  const generatedId = useId();
  const triggerId = id ?? generatedId;

  return (
    <FieldShell
      htmlFor={triggerId}
      label={label}
      required={required}
      labelAction={labelAction}
      helperText={helperText}
      error={error}
      disabled={disabled}
      containerClassName={containerClassName}
      labelClassName={labelClassName}
    >
      <Select
        items={options}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(nextValue) => onValueChange?.(nextValue ?? "")}
        disabled={disabled}
        name={name}
      >
        <SelectTrigger
          id={triggerId}
          aria-invalid={Boolean(error)}
          className={cn(
            "h-[42px] w-full rounded-[10px] border-border bg-card px-3.5 font-outfit text-sm text-foreground data-placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/20",
            error &&
              "border-critical focus-visible:border-critical focus-visible:ring-critical/20",
            triggerClassName,
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FieldShell>
  );
}
