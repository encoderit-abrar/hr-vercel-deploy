import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export interface ModalStatusBarStep {
  id: string;
  label: string;
}

export interface ModalStatusBarProps {
  steps: ModalStatusBarStep[];
  currentId: string;
  className?: string;
}

export default function ModalStatusBar({
  steps,
  currentId,
  className,
}: ModalStatusBarProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentId);

  return (
    <div
      className={cn(
        "flex items-center gap-1.5 overflow-x-auto rounded-[10px] border border-border bg-muted/40 p-1",
        className,
      )}
    >
      {steps.map((step, index) => {
        const isComplete = currentIndex >= 0 && index < currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <div
            key={step.id}
            aria-current={isCurrent ? "step" : undefined}
            className={cn(
              "flex shrink-0 items-center justify-center gap-1.5 rounded-[8px] px-3 py-1.5 font-outfit text-[12.5px] font-semibold whitespace-nowrap transition-colors sm:flex-1",
              isCurrent && "bg-primary text-primary-foreground",
              isComplete && "text-secondary",
              !isCurrent && !isComplete && "text-muted-foreground",
            )}
          >
            {isComplete && <Check className="size-3.5" />}
            {step.label}
          </div>
        );
      })}
    </div>
  );
}
