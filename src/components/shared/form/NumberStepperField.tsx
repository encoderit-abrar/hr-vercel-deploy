"use client";

import { Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

export interface NumberStepperFieldProps {
  value: string;
  onChange: (value: string) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

/** Compact minus/value/plus stepper for bounded numeric inputs (seat caps, limits, quantities). */
export default function NumberStepperField({
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  suffix,
  placeholder = "0",
  disabled,
  className,
}: NumberStepperFieldProps) {
  const numeric = Number(value);
  const current = value !== "" && Number.isFinite(numeric) ? numeric : undefined;

  const clamp = (next: number) => {
    let result = next;
    if (min !== undefined) result = Math.max(min, result);
    if (max !== undefined) result = Math.min(max, result);
    return result;
  };

  const bump = (delta: number) => {
    const base = current ?? min ?? 0;
    onChange(String(clamp(base + delta)));
  };

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-[10px] border border-border bg-white px-2 py-1.5",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => bump(-step)}
        disabled={disabled}
        aria-label="Decrease"
        className="flex size-7 shrink-0 items-center justify-center rounded-[7px] border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
      >
        <Minus className="size-3.5" />
      </button>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value.replace(/[^0-9]/g, ""))}
        className="min-w-0 flex-1 border-0 bg-transparent text-center font-outfit text-[14px] font-semibold text-foreground outline-none"
      />
      {suffix && (
        <span className="shrink-0 font-outfit text-[12.5px] text-muted-foreground">
          {suffix}
        </span>
      )}
      <button
        type="button"
        onClick={() => bump(step)}
        disabled={disabled}
        aria-label="Increase"
        className="flex size-7 shrink-0 items-center justify-center rounded-[7px] border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}
