import { cn } from "@/lib/utils";
import { ArrowDown, ArrowUp } from "lucide-react";

type TrendIndicatorProps = {
  direction: "up" | "down";
  value: string;
  variant?: "pill" | "inline";
  compareLabel?: string;
  className?: string;
};

export default function TrendIndicator({
  direction,
  value,
  variant = "pill",
  compareLabel,
  className,
}: TrendIndicatorProps) {
  const isUp = direction === "up";
  const toneColor = isUp ? "text-success-strong" : "text-critical";
  const Arrow = isUp ? ArrowUp : ArrowDown;

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <span
        className={cn(
          "flex items-center gap-1 text-xs font-semibold",
          toneColor,
          variant === "pill" && [
            "rounded-full px-2 py-[3px]",
            isUp ? "bg-success-bg" : "bg-critical-bg",
          ],
        )}
      >
        <Arrow size={12} />
        {value}
      </span>

      {compareLabel && (
        <span className="text-xs text-[#94A3B8] dark:text-muted-foreground">{compareLabel}</span>
      )}
    </div>
  );
}
