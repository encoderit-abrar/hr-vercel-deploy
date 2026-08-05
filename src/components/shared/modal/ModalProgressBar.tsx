import { cn } from "@/lib/utils";

export interface ModalProgressBarProps {
  /** 1-based index of the current step */
  current: number;
  total: number;
  /** Defaults to "Step {current} of {total}" */
  label?: string;
  showPercent?: boolean;
  className?: string;
}

export default function ModalProgressBar({
  current,
  total,
  label,
  showPercent = true,
  className,
}: ModalProgressBarProps) {
  const percent = total > 0 ? Math.min(100, Math.max(0, (current / total) * 100)) : 0;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-center justify-between">
        <span className="font-outfit text-[12.5px] font-medium text-muted-foreground">
          {label ?? `Step ${current} of ${total}`}
        </span>
        {showPercent && (
          <span className="font-outfit text-[12.5px] font-semibold text-foreground">
            {Math.round(percent)}%
          </span>
        )}
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
