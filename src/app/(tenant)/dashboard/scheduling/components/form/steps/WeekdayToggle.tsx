import { cn } from "@/lib/utils";
import { WEEKDAY_OPTIONS } from "../../../shiftFormSchema";

export interface WeekdayToggleProps {
  value: string[];
  onChange: (value: string[]) => void;
}

export default function WeekdayToggle({ value, onChange }: WeekdayToggleProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {WEEKDAY_OPTIONS.map((day) => {
        const selected = value.includes(day.value);
        return (
          <button
            key={day.value}
            type="button"
            aria-label={day.value}
            aria-pressed={selected}
            onClick={() =>
              onChange(
                selected ? value.filter((d) => d !== day.value) : [...value, day.value],
              )
            }
            className={cn(
              "flex size-9 items-center justify-center rounded-full border font-outfit text-[13px] font-semibold transition-colors",
              selected
                ? "border-secondary bg-secondary/10 text-secondary"
                : "border-border bg-card text-muted-foreground hover:border-secondary/40 hover:text-secondary",
            )}
          >
            {day.label}
          </button>
        );
      })}
    </div>
  );
}
