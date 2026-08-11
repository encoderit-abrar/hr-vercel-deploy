import { cn } from "@/lib/utils";
import type { ScheduleEntry } from "../data";

export function OpenShiftChip({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center rounded-[10px] border border-critical/20 bg-critical-bg px-3 py-[17px] text-left transition-colors hover:bg-critical-bg/70"
    >
      <span className="font-outfit text-[13px] font-bold text-critical">
        Open Shift
      </span>
    </button>
  );
}

export function ShiftChip({
  entry,
  tone = "default",
  onClick,
}: {
  entry: ScheduleEntry;
  tone?: "default" | "overflow";
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col gap-0.5 rounded-[10px] border px-3 py-2.5 text-left transition-colors cursor-pointer",
        tone === "overflow"
          ? "border-warning/25 bg-warning-bg hover:bg-warning-bg/70"
          : "border-border bg-card hover:bg-muted/50",
      )}
    >
      <span
        className={cn(
          "font-outfit text-[11px] font-bold",
          tone === "overflow" ? "text-warning" : "text-primary-navy-dark",
        )}
      >
        {entry.startTime} – {entry.endTime}
      </span>
      <span className="font-outfit text-[11.5px] font-medium text-muted-foreground">
        {entry.staffName}
      </span>
    </button>
  );
}
