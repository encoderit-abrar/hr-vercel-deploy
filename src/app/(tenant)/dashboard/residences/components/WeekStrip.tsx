import { cn } from "@/lib/utils";
import type { ScheduleDay } from "../data";

export interface WeekStripProps {
  week: ScheduleDay[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  className?: string;
}

const DOT_COUNT = 3;

export default function WeekStrip({
  week,
  selectedIndex,
  onSelect,
  className,
}: WeekStripProps) {
  const maxEvents = Math.max(...week.map((day) => day.events.length), 1);

  return (
    <div className={cn("grid grid-cols-7 gap-2", className)}>
      {week.map((day, index) => {
        const isSelected = index === selectedIndex;
        const filledDots =
          day.events.length === 0
            ? 0
            : Math.min(
                DOT_COUNT,
                Math.max(1, Math.round((day.events.length / maxEvents) * DOT_COUNT)),
              );

        return (
          <button
            key={day.dayLabel}
            type="button"
            onClick={() => onSelect(index)}
            className={cn(
              "flex flex-col items-center gap-1 rounded-[10px] border px-2 py-2.5 text-center transition-colors",
              isSelected
                ? "border-primary bg-primary text-primary-foreground shadow-[0px_2px_6px_0px_rgba(30,58,95,0.25)]"
                : "border-border bg-card text-foreground hover:bg-muted",
            )}
          >
            <span
              className={cn(
                "font-outfit text-[10.5px] font-semibold tracking-wide uppercase",
                isSelected ? "text-primary-foreground/80" : "text-muted-foreground",
              )}
            >
              {day.dayLabel}
            </span>
            <span className="font-outfit text-[17px] font-bold">
              {day.dateLabel}
            </span>
            <span
              className={cn(
                "font-outfit text-[10.5px]",
                isSelected ? "text-primary-foreground/80" : "text-muted-foreground",
              )}
            >
              {day.events.length} event{day.events.length === 1 ? "" : "s"}
            </span>
            <span className="flex items-center gap-0.5 pt-0.5">
              {Array.from({ length: DOT_COUNT }).map((_, dotIndex) => (
                <span
                  key={dotIndex}
                  className={cn(
                    "size-[3.5px] rounded-full",
                    dotIndex < filledDots
                      ? isSelected
                        ? "bg-primary-foreground"
                        : "bg-secondary"
                      : isSelected
                        ? "bg-primary-foreground/30"
                        : "bg-border",
                  )}
                />
              ))}
            </span>
          </button>
        );
      })}
    </div>
  );
}
