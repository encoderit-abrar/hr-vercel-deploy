import { CheckCircle2, Circle } from "lucide-react";
import { useMemo } from "react";

import { cn } from "@/lib/utils";
import type { PlanFormValues } from "../../planData";
import PlanPreviewCard from "./PlanPreviewCard";

export default function PlanFormSidebar({ values }: { values: PlanFormValues }) {
  const checklist = useMemo(
    () => [
      { label: "Plan Information", complete: Boolean(values.name && values.type) },
      {
        label: "Pricing & Billing",
        complete: Boolean(values.monthlyPrice && values.billingCycle),
      },
      { label: "Plan Limits", complete: Boolean(values.maxSeats) },
      {
        label: "Features & Services",
        complete: Object.values(values.features).some(Boolean),
      },
      { label: "Status & Availability", complete: Boolean(values.status) },
    ],
    [values],
  );
  const completedCount = checklist.filter((item) => item.complete).length;
  const completionPercent = Math.round((completedCount / checklist.length) * 100);

  return (
    <>
      <div className="flex flex-col gap-2">
        <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
          Live Preview
        </span>
        <PlanPreviewCard values={values} />
      </div>

      <div className="flex flex-col gap-1">
        <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
          Setup Checklist
        </span>
        <ul className="flex flex-col gap-0.5">
          {checklist.map((item) => (
            <li key={item.label} className="flex items-center gap-2.5 rounded-[10px] px-2 py-2">
              {item.complete ? (
                <CheckCircle2 className="size-4 shrink-0 text-secondary" />
              ) : (
                <Circle className="size-4 shrink-0 text-muted-foreground" />
              )}
              <span
                className={cn(
                  "font-outfit text-[13px]",
                  item.complete ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-2 rounded-[12px] border border-border bg-card p-3.5">
        <div className="flex items-center justify-between font-outfit text-[12.5px] text-muted-foreground">
          <span>Completion</span>
          <span>{completionPercent}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-secondary transition-all duration-300"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
        <span className="font-outfit text-[12px] text-muted-foreground">
          {completedCount} of {checklist.length} sections complete
        </span>
      </div>
    </>
  );
}
