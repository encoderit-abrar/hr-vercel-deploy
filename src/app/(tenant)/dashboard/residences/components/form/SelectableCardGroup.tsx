import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type SelectableCardTone = "success" | "warning" | "danger" | "purple" | "info" | "teal";

const TONE_STYLES: Record<SelectableCardTone, string> = {
  success: "bg-[#E9F5EE] text-[#3FA66D] dark:bg-[#132e1f] dark:text-[#4fb97d]",
  warning: "bg-[#FBF3E9] text-[#E9A23B] dark:bg-[#3b2d17] dark:text-[#f5b054]",
  danger: "bg-[#FBEAEC] text-[#D64545] dark:bg-[#3b1b1b] dark:text-[#e85d5d]",
  purple: "bg-[#F0ECFB] text-[#7656D6] dark:bg-[#241c3b] dark:text-[#9b85e0]",
  info: "bg-[#EEF3F8] text-[#61758D] dark:bg-[#1a2332] dark:text-[#8e9eaf]",
  teal: "bg-[#E4F3F2] text-[#0E6E6A] dark:bg-[#123230] dark:text-[#2dd4bf]",
};

export interface SelectableCardOption {
  value: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  /** Tints the icon box a fixed color regardless of selection state */
  tone?: SelectableCardTone;
}

export interface SelectableCardGroupProps {
  options: SelectableCardOption[];
  value: string;
  onChange: (value: string) => void;
  columns?: 1 | 2;
  variant?: "card" | "pill" | "status";
  className?: string;
}

export default function SelectableCardGroup({
  options,
  value,
  onChange,
  columns = 2,
  variant = "card",
  className,
}: SelectableCardGroupProps) {
  return (
    <div
      role="radiogroup"
      className={cn(
        variant === "pill"
          ? "flex flex-wrap gap-2.5"
          : cn("grid gap-2.5", columns === 2 ? "grid-cols-2" : "grid-cols-1"),
        variant === "status" && "grid-cols-3",
        className,
      )}
    >
      {options.map((option) => {
        const isSelected = option.value === value;
        const toneClass = option.tone ? TONE_STYLES[option.tone] : undefined;

        if (variant === "pill") {
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(option.value)}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-[12px] border px-4 py-3 font-outfit text-[13.5px] font-semibold transition-colors",
                isSelected
                  ? "border-secondary bg-secondary/10 text-secondary"
                  : "border-border bg-card text-muted-foreground hover:border-secondary/40",
              )}
            >
              {option.icon}
              {isSelected && <Check size={14} />}
              {option.label}
            </button>
          );
        }

        if (variant === "status") {
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(option.value)}
              className={cn(
                "flex flex-col items-center gap-2 rounded-[12px] border p-4 text-center transition-colors",
                isSelected
                  ? "border-secondary bg-secondary/5"
                  : "border-border bg-card hover:border-secondary/40",
              )}
            >
              {option.icon && (
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full",
                    toneClass ?? "bg-muted text-muted-foreground",
                  )}
                >
                  {option.icon}
                </span>
              )}
              <span
                className={cn(
                  "font-outfit text-[13.5px] font-semibold",
                  isSelected ? "text-secondary" : "text-foreground",
                )}
              >
                {option.label}
              </span>
            </button>
          );
        }

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onChange(option.value)}
            className={cn(
              "flex items-center gap-3 rounded-[12px] border p-3.5 text-left transition-colors",
              isSelected
                ? "border-secondary bg-[#F7FCFB] shadow-[0px_0px_0px_3px_rgba(20,128,123,0.1)] dark:bg-[#0f2624]"
                : "border-border bg-card hover:border-secondary/40",
            )}
          >
            {option.icon && (
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-[10px]",
                  toneClass ??
                    (isSelected
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-muted text-muted-foreground"),
                )}
              >
                {option.icon}
              </span>
            )}
            <div className="flex flex-col gap-0.5">
              <span
                className={cn(
                  "font-outfit text-[13.5px] font-semibold",
                  isSelected ? "text-secondary" : "text-foreground",
                )}
              >
                {option.label}
              </span>
              {option.description && (
                <span className="font-outfit text-[11.5px] text-muted-foreground">
                  {option.description}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
