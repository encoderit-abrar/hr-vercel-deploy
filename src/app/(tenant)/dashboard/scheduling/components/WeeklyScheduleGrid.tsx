import { addDays, format } from "date-fns";

import { cn } from "@/lib/utils";
import {
  getEntriesFor,
  RESIDENCES,
  TODAY_ISO,
  type ScheduleEntry,
} from "../data";
import { OpenShiftChip, ShiftChip } from "./ShiftChip";

export interface WeekDay {
  date: Date;
  iso: string;
  label: string;
  isToday: boolean;
}

export function getWeekdays(weekStart: Date): WeekDay[] {
  return Array.from({ length: 5 }, (_, i) => {
    const date = addDays(weekStart, i);
    const iso = format(date, "yyyy-MM-dd");
    return {
      date,
      iso,
      label: format(date, "EEE d"),
      isToday: iso === TODAY_ISO,
    };
  });
}

function DayCell({
  residence,
  day,
  entries,
  onViewAll,
  onEditEntry,
}: {
  residence: string;
  day: WeekDay;
  entries: ScheduleEntry[];
  onViewAll: (residence: string, day: WeekDay) => void;
  onEditEntry: (entry: ScheduleEntry) => void;
}) {
  if (entries.length === 0) {
    return <div className="min-h-[80px]" />;
  }

  if (entries.length === 1 && entries[0].status === "Open") {
    return <OpenShiftChip onClick={() => onEditEntry(entries[0])} />;
  }

  const [first, ...rest] = entries;
  const overflow = rest.length - 1;

  return (
    <div className="flex flex-col gap-2">
      <ShiftChip entry={first} onClick={() => onEditEntry(first)} />
      {rest.length > 0 && (
        <ShiftChip
          entry={rest[0]}
          tone="overflow"
          onClick={() => onEditEntry(rest[0])}
        />
      )}
      {overflow > 0 && (
        <button
          type="button"
          onClick={() => onViewAll(residence, day)}
          className="self-start font-outfit text-[11px] font-bold text-secondary cursor-pointer hover:underline"
        >
          +{overflow} more · view all
        </button>
      )}
    </div>
  );
}

export interface WeeklyScheduleGridProps {
  weekStart: Date;
  entries: ScheduleEntry[];
  onViewDay: (residence: string, day: WeekDay) => void;
  onEditEntry: (entry: ScheduleEntry) => void;
}

export default function WeeklyScheduleGrid({
  weekStart,
  entries: allEntries,
  onViewDay,
  onEditEntry,
}: WeeklyScheduleGridProps) {
  const days = getWeekdays(weekStart);

  return (
    <div className="overflow-x-auto rounded-[10px] border border-border bg-card shadow-[0px_1px_3px_0px_rgba(16,42,67,0.04)]">
      <div className="grid min-w-[720px] grid-cols-[180px_repeat(5,1fr)]">
        <div className="border-b border-r border-table-header-border bg-table-header-bg" />
        {days.map((day) => (
          <div
            key={day.iso}
            className={cn(
              "flex items-center border-b border-table-header-border px-4 py-3",
              day.isToday ? "bg-secondary/5" : "bg-table-header-bg",
            )}
          >
            <span className="font-outfit text-[11px] font-semibold tracking-wide text-table-header-foreground uppercase">
              {day.label}
              {day.isToday && " (Today)"}
            </span>
          </div>
        ))}

        {RESIDENCES.map((residence, rowIndex) => (
          <div key={residence.name} className="contents">
            <div
              className={cn(
                "flex flex-col justify-center gap-0.5 border-r border-border px-4 py-3.5",
                rowIndex < RESIDENCES.length - 1 && "border-b",
              )}
            >
              <span className="font-outfit text-[14px] font-semibold text-primary-navy-dark">
                {residence.name}
              </span>
              <span className="font-outfit text-[11.5px] text-muted-foreground">
                {residence.careLevelLabel}
              </span>
            </div>
            {days.map((day) => (
              <div
                key={day.iso}
                className={cn(
                  "flex flex-col justify-center gap-2 border-border p-3.5",
                  rowIndex < RESIDENCES.length - 1 && "border-b",
                  day.isToday && "bg-secondary/5",
                )}
              >
                <DayCell
                  residence={residence.name}
                  day={day}
                  entries={getEntriesFor(allEntries, residence.name, day.iso)}
                  onViewAll={onViewDay}
                  onEditEntry={onEditEntry}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
