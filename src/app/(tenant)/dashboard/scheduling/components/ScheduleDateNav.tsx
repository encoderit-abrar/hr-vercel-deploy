"use client";

import { format } from "date-fns";
import { CalendarIcon, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export interface ScheduleDateNavProps {
  label: string;
  date: Date;
  onSelectDate: (date: Date) => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function ScheduleDateNav({
  label,
  date,
  onSelectDate,
  onPrev,
  onNext,
}: ScheduleDateNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className="flex h-9 items-center gap-2 rounded-[9px] border border-border bg-card px-3 font-outfit text-[13px] font-medium text-foreground transition-colors hover:bg-muted/50"
      >
        <CalendarIcon size={14} className="text-muted-foreground" />
        {label}
        <ChevronDown size={14} className="text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <div className="flex items-center justify-between gap-2 border-b border-border p-2">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous"
            className="flex size-8 items-center justify-center rounded-[8px] text-muted-foreground transition-colors hover:bg-muted"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="font-outfit text-[13px] font-semibold text-foreground">
            {format(date, "MMMM yyyy")}
          </span>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next"
            className="flex size-8 items-center justify-center rounded-[8px] text-muted-foreground transition-colors hover:bg-muted"
          >
            <ChevronRight size={16} />
          </button>
        </div>
        <Calendar
          mode="single"
          month={date}
          selected={date}
          onSelect={(next) => {
            if (next) onSelectDate(next);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
