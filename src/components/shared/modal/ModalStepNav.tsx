"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface ModalStep {
  id: string;
  label: ReactNode;
  /** Only shown when `density="rich"` */
  description?: ReactNode;
  /** Rendered inside the step's number/icon bubble, e.g. "1" or a lucide icon */
  icon?: ReactNode;
  disabled?: boolean;
  completed?: boolean;
}

export interface ModalStepNavProps {
  steps: ModalStep[];
  value: string;
  onValueChange: (id: string) => void;
  density?: "compact" | "rich";
  /** Optional contextual tip card rendered beneath the step list */
  infoTip?: ReactNode;
  className?: string;
  /**
   * "circle" (default) wraps `step.icon` in a colored circular bubble and
   * substitutes a checkmark once `completed`. "raw" renders `step.icon`
   * as-is — use this when the icon already carries its own background,
   * color, and completed-state checkmark badge.
   */
  iconVariant?: "circle" | "raw";
}

export default function ModalStepNav({
  steps,
  value,
  onValueChange,
  density = "compact",
  infoTip,
  className,
  iconVariant = "circle",
}: ModalStepNavProps) {
  return (
    <div
      role="tablist"
      aria-orientation="vertical"
      className={cn(
        "flex flex-row gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0",
        className,
      )}
    >
      {steps.map((step) => {
        const isActive = step.id === value;

        return (
          <button
            key={step.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-disabled={step.disabled}
            disabled={step.disabled}
            onClick={() => onValueChange(step.id)}
            className={cn(
              "flex shrink-0 items-start gap-2.5 rounded-[10px] border border-transparent px-3 py-2.5 text-left transition-colors disabled:pointer-events-none disabled:opacity-50 lg:shrink",
              isActive
                ? "border-border bg-card shadow-[0px_1px_3px_0px_rgba(16,42,67,0.08)]"
                : "hover:bg-white/60 dark:hover:bg-white/5",
            )}
          >
            {iconVariant === "raw" ? (
              step.icon
            ) : (
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full font-outfit text-[12.5px] font-semibold",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : step.completed
                      ? "bg-secondary/15 text-secondary"
                      : "bg-muted text-muted-foreground",
                )}
              >
                {step.completed && !isActive ? (
                  <Check className="size-3.5" />
                ) : (
                  step.icon
                )}
              </span>
            )}
            <span className="flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5">
              <span
                className={cn(
                  "font-outfit text-[13.5px] font-medium whitespace-nowrap lg:whitespace-normal",
                  isActive ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {step.label}
              </span>
              {density === "rich" && step.description && (
                <span className="hidden font-outfit text-[12px] text-muted-foreground lg:block">
                  {step.description}
                </span>
              )}
            </span>
          </button>
        );
      })}
      {infoTip && <div className="mt-1 hidden lg:block">{infoTip}</div>}
    </div>
  );
}
