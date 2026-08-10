import { Check, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface SetupProgressStep {
  id: string;
  label: string;
  done: boolean;
}

export function SetupProgressCard({ steps }: { steps: SetupProgressStep[] }) {
  return (
    <div className="rounded-[14px] border border-border bg-card p-4">
      <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
        Setup Progress
      </span>
      <div className="mt-2 flex flex-col">
        {steps.map((step) => (
          <div key={step.id} className="flex items-center gap-2.5 py-1.5">
            <span
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-full",
                step.done
                  ? "bg-secondary text-secondary-foreground"
                  : "border border-border text-transparent",
              )}
            >
              {step.done && <Check size={12} />}
            </span>
            <span
              className={cn(
                "font-outfit text-[12.5px]",
                step.done ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AlmostThereCard({
  heading,
  description,
}: {
  heading: ReactNode;
  description: ReactNode;
}) {
  return (
    <div className="flex items-start gap-2.5 rounded-[14px] border border-[#F3E6D0] bg-[#FEFAF3] p-3.5 dark:border-[#3b2d17] dark:bg-[#241c0f]">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF7E8] text-[#E9A23B] dark:bg-[#3b2d17] dark:text-[#f5b054]">
        <Sparkles size={14} />
      </span>
      <div className="flex flex-col gap-0.5">
        <span className="font-outfit text-[12.5px] font-semibold text-[#A9791F] dark:text-[#f5b054]">
          {heading}
        </span>
        <span className="font-outfit text-[11.5px] text-[#A98A4A] dark:text-[#c9a35c]">
          {description}
        </span>
      </div>
    </div>
  );
}
