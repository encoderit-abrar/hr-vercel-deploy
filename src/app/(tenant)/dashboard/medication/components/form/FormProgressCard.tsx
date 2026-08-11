import { ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

export interface FormProgressCardProps {
  stepNumber: number;
  totalSteps: number;
  tip: ReactNode;
}

export default function FormProgressCard({
  stepNumber,
  totalSteps,
  tip,
}: FormProgressCardProps) {
  const percent = Math.round((stepNumber / totalSteps) * 100);

  return (
    <div className="mt-auto flex flex-col gap-3">
      <div className="rounded-[12px] border border-border bg-card p-3.5">
        <div className="flex items-center justify-between">
          <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
            Progress
          </span>
          <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
            Step {stepNumber} of {totalSteps}
          </span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-secondary transition-[width]"
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className="mt-2 block font-outfit text-[11px] font-semibold text-secondary">
          {percent}% complete
        </span>
      </div>
      <div className="flex flex-col gap-1.5 rounded-[10px] border border-dashed border-border bg-card p-3">
        <ShieldCheck size={14} className="text-[#2A5DA6]" />
        <p className="font-outfit text-[11.5px] text-muted-foreground">{tip}</p>
      </div>
    </div>
  );
}
