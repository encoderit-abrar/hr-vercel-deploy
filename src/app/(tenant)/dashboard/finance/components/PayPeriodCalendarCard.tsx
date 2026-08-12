"use client";

import { addDays, eachDayOfInterval, endOfWeek, format, isSameDay, isSameMonth, parseISO, startOfWeek } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

import Card from "@/components/shared/Card";
import { cn } from "@/lib/utils";

const WEEKDAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

export interface PayPeriodCalendarCardProps {
  rangeStart: string;
  rangeEnd: string;
  payDate: string;
}

export default function PayPeriodCalendarCard({ rangeStart, rangeEnd, payDate }: PayPeriodCalendarCardProps) {
  const start = parseISO(rangeStart);
  const end = parseISO(rangeEnd);
  const pay = parseISO(payDate);

  const gridStart = startOfWeek(start);
  const gridEnd = endOfWeek(addDays(end, 3));
  const days = eachDayOfInterval({ start: gridStart, end: gridEnd });

  const monthLabel = `${format(start, "MMM")} – ${format(end, "MMM yyyy")}`;

  return (
    <Card padding="p-0" className="gap-0">
      <div className="flex items-center justify-between border-b border-border p-4">
        <h3 className="font-outfit text-[14px] font-bold text-primary-navy-dark">Pay Period Calendar</h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous period"
            className="flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted"
          >
            <ChevronLeft size={14} />
          </button>
          <span className="font-outfit text-[12px] font-semibold text-primary-navy-dark">{monthLabel}</span>
          <button
            type="button"
            aria-label="Next period"
            className="flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 p-4">
        <div className="grid grid-cols-7 gap-[3px]">
          {WEEKDAY_LABELS.map((label, index) => (
            <span
              key={`${label}-${index}`}
              className="flex h-6 items-center justify-center font-outfit text-[10px] font-semibold text-muted-foreground"
            >
              {index % 2 === 1 ? label : ""}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-[3px]">
          {days.map((day) => {
            const isStart = isSameDay(day, start);
            const isEnd = isSameDay(day, end);
            const isPayDate = isSameDay(day, pay);
            const isHighlighted = isStart || isEnd || isPayDate;
            const inCurrentRange = day >= start && day <= addDays(end, 3);

            return (
              <span
                key={day.toISOString()}
                className={cn(
                  "flex h-[30px] items-center justify-center rounded-[7px] font-outfit text-[11.5px] font-medium",
                  isStart && "bg-secondary text-white",
                  isEnd && "bg-warning text-white",
                  isPayDate && "bg-success text-white",
                  !isHighlighted && inCurrentRange && "text-foreground",
                  !isHighlighted && !inCurrentRange && "text-muted-foreground/50",
                  !isSameMonth(day, start) && !isSameMonth(day, end) && !isHighlighted && "text-muted-foreground/30",
                )}
              >
                {format(day, "d")}
              </span>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-1.5 border-t border-border p-4">
        <div className="flex items-center gap-2">
          <span className="size-2.5 shrink-0 rounded-[3px] bg-secondary" />
          <span className="font-outfit text-[11.5px] text-muted-foreground">
            Pay Period Start · {format(start, "MMM d")}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-2.5 shrink-0 rounded-[3px] bg-warning" />
          <span className="font-outfit text-[11.5px] text-muted-foreground">
            Pay Period End · {format(end, "MMM d")}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-2.5 shrink-0 rounded-[3px] bg-success" />
          <span className="font-outfit text-[11.5px] text-muted-foreground">
            Pay Date · {format(pay, "MMM d")}
          </span>
        </div>
      </div>
    </Card>
  );
}
