import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export interface IncidentChecklistStep {
  id: string;
  label: string;
  done: boolean;
}

export default function IncidentStatusChecklist({ steps }: { steps: IncidentChecklistStep[] }) {
  return (
    <div className="rounded-[14px] border border-border bg-card p-4">
      <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">Report Checklist</span>
      <div className="mt-2 flex flex-col">
        {steps.map((step) => (
          <div key={step.id} className="flex items-center gap-2.5 py-1.5">
            <span
              className={cn(
                "flex size-5 shrink-0 items-center justify-center rounded-full",
                step.done ? "bg-secondary text-secondary-foreground" : "border border-border text-transparent",
              )}
            >
              {step.done && <Check size={12} />}
            </span>
            <span className={cn("font-outfit text-[12.5px]", step.done ? "text-foreground" : "text-muted-foreground")}>
              {step.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
