"use client";

import { format } from "date-fns";
import { useState } from "react";
import type { DateRange } from "react-day-picker";

import CalendarIcon from "@/components/icons/CalendarIcon";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface DateFilterFieldBaseProps {
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  align?: "start" | "center" | "end";
  numberOfMonths?: number;
}

export interface DateFilterFieldSingleProps extends DateFilterFieldBaseProps {
  mode?: "single";
  value?: Date;
  onChange: (date: Date | undefined) => void;
}

export interface DateFilterFieldRangeProps extends DateFilterFieldBaseProps {
  mode: "range";
  value?: DateRange;
  onChange: (range: DateRange | undefined) => void;
}

export type DateFilterFieldProps =
  | DateFilterFieldSingleProps
  | DateFilterFieldRangeProps;

function formatRangeLabel(range: DateRange | undefined) {
  if (!range?.from) return undefined;
  if (!range.to) return format(range.from, "MMM d, yyyy");

  const sameYear = range.from.getFullYear() === range.to.getFullYear();
  const fromLabel = format(range.from, sameYear ? "MMM d" : "MMM d, yyyy");
  const toLabel = format(range.to, "MMM d, yyyy");
  return `${fromLabel} - ${toLabel}`;
}

/**
 * Compact button-trigger date picker for table toolbars/filter sheets.
 * Supports a single date (`mode="single"`, the default) or a date range
 * (`mode="range"`) from the same component.
 */
export default function DateFilterField(props: DateFilterFieldProps) {
  const {
    placeholder = "Select date",
    className,
    disabled,
    align = "start",
    numberOfMonths = 1,
  } = props;
  const [open, setOpen] = useState(false);

  const label =
    props.mode === "range"
      ? formatRangeLabel(props.value)
      : props.value
        ? format(props.value, "MMM d, yyyy")
        : undefined;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={disabled}
        className={cn(
          "flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium text-info transition-colors outline-none hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20 disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
      >
        <CalendarIcon size={14} />
        <span className={label ? "text-foreground" : "text-info"}>
          {label ?? placeholder}
        </span>
      </PopoverTrigger>

      <PopoverContent align={align} className="w-auto p-0">
        {props.mode === "range" ? (
          <>
            <Calendar
              mode="range"
              selected={props.value}
              onSelect={props.onChange}
              numberOfMonths={numberOfMonths}
            />
            {/* Range mode always needs an explicit confirm: react-day-picker
                fires onSelect with from === to on the very first click, so
                closing on "from && to" would dismiss the popover before the
                user can pick an end date. */}
            <div className="flex items-center justify-end gap-2 border-t border-border p-2">
              {props.value?.from && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => props.onChange(undefined)}
                >
                  Clear dates
                </Button>
              )}
              <Button
                type="button"
                variant="admin"
                size="sm"
                onClick={() => setOpen(false)}
              >
                Apply
              </Button>
            </div>
          </>
        ) : (
          <Calendar
            mode="single"
            selected={props.value}
            onSelect={(date) => {
              props.onChange(date);
              setOpen(false);
            }}
            numberOfMonths={numberOfMonths}
          />
        )}
      </PopoverContent>
    </Popover>
  );
}
