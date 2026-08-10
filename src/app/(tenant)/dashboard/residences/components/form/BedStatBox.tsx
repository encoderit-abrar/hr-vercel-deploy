import type { InputHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface BedStatBoxProps {
  icon: ReactNode;
  iconClassName: string;
  label: ReactNode;
  unit: string;
  highlight?: boolean;
  readOnlyValue?: string;
  inputProps?: InputHTMLAttributes<HTMLInputElement>;
  error?: string;
}

export default function BedStatBox({
  icon,
  iconClassName,
  label,
  unit,
  highlight,
  readOnlyValue,
  inputProps,
  error,
}: BedStatBoxProps) {
  return (
    <div
      className={cn(
        "flex flex-1 flex-col gap-2.5 rounded-[12px] border p-3.5",
        highlight
          ? "border-[#BFE3E0] bg-[#F7FCFB] dark:border-[#1f4844] dark:bg-[#0f2624]"
          : "border-border bg-card",
      )}
    >
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-[8px] [&_svg]:size-3.5",
            iconClassName,
          )}
        >
          {icon}
        </span>
        <span className="font-outfit text-[11.5px] font-semibold text-muted-foreground">
          {label}
        </span>
      </div>
      <div className="flex items-baseline gap-1.5">
        {readOnlyValue !== undefined ? (
          <span className="font-outfit text-[20px] font-bold text-primary-navy-dark">
            {readOnlyValue}
          </span>
        ) : (
          <input
            type="text"
            inputMode="numeric"
            className="w-16 bg-transparent border-b border-b-border font-outfit text-[20px] font-bold text-primary-navy-dark outline-none"
            {...inputProps}
          />
        )}
        <span className="font-outfit text-[12px] text-muted-foreground">
          {unit}
        </span>
      </div>
      {error && (
        <span className="font-outfit text-[11px] text-destructive">
          {error}
        </span>
      )}
    </div>
  );
}
