"use client";

import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import FieldShell from "./FieldShell";

export interface DateFieldProps {
  label?: ReactNode;
  required?: boolean;
  error?: string;
  helperText?: ReactNode;
  labelAction?: ReactNode;
  placeholder?: string;
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  dateFormat?: string;
  disabled?: boolean;
  fromDate?: Date;
  toDate?: Date;
  id?: string;
  containerClassName?: string;
  labelClassName?: string;
  triggerClassName?: string;
}

export default function DateField({
  label,
  required,
  error,
  helperText,
  labelAction,
  placeholder = "Select date",
  value,
  onChange,
  dateFormat = "MMM d, yyyy",
  disabled,
  fromDate,
  toDate,
  id,
  containerClassName,
  labelClassName,
  triggerClassName,
}: DateFieldProps) {
  const [open, setOpen] = useState(false);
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
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          id={triggerId}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          className={cn(
            "flex h-[42px] w-full items-center justify-between rounded-[10px] border border-border bg-white px-3.5 font-outfit text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20 disabled:cursor-not-allowed disabled:opacity-50",
            value ? "text-foreground" : "text-muted-foreground",
            error &&
              "border-critical focus-visible:border-critical focus-visible:ring-critical/20",
            triggerClassName,
          )}
        >
          <span>{value ? format(value, dateFormat) : placeholder}</span>
          <CalendarIcon className="size-4 shrink-0 text-muted-foreground" />
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
          <Calendar
            mode="single"
            selected={value}
            onSelect={(date) => {
              onChange?.(date);
              setOpen(false);
            }}
            startMonth={fromDate}
            endMonth={toDate}
            disabled={
              fromDate || toDate
                ? [
                    ...(fromDate ? [{ before: fromDate }] : []),
                    ...(toDate ? [{ after: toDate }] : []),
                  ]
                : undefined
            }
          />
        </PopoverContent>
      </Popover>
    </FieldShell>
  );
}
