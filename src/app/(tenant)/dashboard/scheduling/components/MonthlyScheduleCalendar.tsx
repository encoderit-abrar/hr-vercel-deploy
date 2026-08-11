import {
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from "date-fns";

import { cn } from "@/lib/utils";
import { getEntriesForDate, TODAY_ISO, type ScheduleEntry } from "../data";

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export interface MonthlyScheduleCalendarProps {
  month: Date;
  entries: ScheduleEntry[];
  onViewDay: (date: Date) => void;
}

export default function MonthlyScheduleCalendar({
  month,
  entries: allEntries,
  onViewDay,
}: MonthlyScheduleCalendarProps) {
  const rangeStart = startOfWeek(startOfMonth(month), { weekStartsOn: 0 });
  const rangeEnd = endOfWeek(endOfMonth(month), { weekStartsOn: 0 });
  const days = eachDayOfInterval({ start: rangeStart, end: rangeEnd });

  return (
    <div className="overflow-hidden rounded-[10px] border border-border bg-card shadow-[0px_1px_3px_0px_rgba(16,42,67,0.04)]">
      <div className="grid grid-cols-7 border-b border-table-header-border bg-table-header-bg">
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="px-3 py-2.5 text-center">
            <span className="font-outfit text-[11px] font-semibold tracking-wide text-table-header-foreground uppercase">
              {label}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {days.map((day) => {
          const iso = format(day, "yyyy-MM-dd");
          const inMonth = isSameMonth(day, month);
          const isToday = iso === TODAY_ISO;
          const entries = getEntriesForDate(allEntries, iso);
          const openCount = entries.filter((e) => e.status === "Open").length;

          return (
            <button
              key={iso}
              type="button"
              disabled={entries.length === 0}
              onClick={() => onViewDay(day)}
              className={cn(
                "flex min-h-[92px] flex-col items-start gap-1.5 border-r border-b border-border p-2.5 text-left transition-colors",
                entries.length > 0 && "cursor-pointer hover:bg-muted/40",
                entries.length === 0 && "cursor-default",
                !inMonth && "bg-muted/20",
                isToday && "bg-secondary/5",
              )}
            >
              <span
                className={cn(
                  "font-outfit text-[12.5px] font-semibold",
                  isToday
                    ? "text-secondary"
                    : inMonth
                      ? "text-foreground"
                      : "text-muted-foreground/60",
                )}
              >
                {format(day, "d")}
              </span>
              {entries.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  <span className="rounded-full bg-muted px-2 py-0.5 font-outfit text-[10px] font-semibold text-muted-foreground">
                    {entries.length} shifts
                  </span>
                  {openCount > 0 && (
                    <span className="rounded-full bg-critical-bg px-2 py-0.5 font-outfit text-[10px] font-semibold text-critical">
                      {openCount} open
                    </span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
