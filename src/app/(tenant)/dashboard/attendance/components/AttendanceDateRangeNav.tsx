"use client";

import { format } from "date-fns";
import { CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export interface AttendanceDateRangeNavProps {
  label: string;
  rangeStart: Date;
  onSelectDate: (date: Date) => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function AttendanceDateRangeNav({
  label,
  rangeStart,
  onSelectDate,
  onPrev,
  onNext,
}: AttendanceDateRangeNavProps) {
  return (
    <Popover>
      <PopoverTrigger className="flex h-10 items-center gap-2 rounded-[9px] border border-border bg-card px-3 font-outfit text-[13px] font-medium text-foreground transition-colors hover:bg-muted/50">
        <CalendarIcon size={14} className="text-muted-foreground" />
        {label}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <div className="flex items-center justify-between gap-2 border-b border-border p-2">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous week"
            className="flex size-8 items-center justify-center rounded-[8px] text-muted-foreground transition-colors hover:bg-muted"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="font-outfit text-[13px] font-semibold text-foreground">
            {format(rangeStart, "MMMM yyyy")}
          </span>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next week"
            className="flex size-8 items-center justify-center rounded-[8px] text-muted-foreground transition-colors hover:bg-muted"
          >
            <ChevronRight size={16} />
          </button>
        </div>
        <Calendar
          mode="single"
          month={rangeStart}
          selected={rangeStart}
          onSelect={(next) => next && onSelectDate(next)}
        />
      </PopoverContent>
    </Popover>
  );
}
