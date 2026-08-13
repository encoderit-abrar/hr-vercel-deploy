import { AlertTriangle } from "lucide-react";

import { cn } from "@/lib/utils";
import type { IncidentFormValues } from "../../incidentFormSchema";

const TONE_STYLES = {
  Critical: {
    bar: "bg-critical-bg border-critical/25",
    iconBox: "bg-critical/15 text-critical",
    title: "text-critical",
    subtitle: "text-critical/80",
    badge: "bg-critical/15 text-critical",
  },
  High: {
    bar: "bg-warning-bg border-warning/25",
    iconBox: "bg-warning/15 text-warning",
    title: "text-warning",
    subtitle: "text-warning/80",
    badge: "bg-warning/15 text-warning",
  },
} as const;

export default function IncidentStatusBar({ severity }: { severity: IncidentFormValues["severity"] }) {
  if (severity !== "Critical" && severity !== "High") return null;

  const tone = TONE_STYLES[severity];
  const isCritical = severity === "Critical";

  return (
    <div className={cn("flex items-start justify-between gap-3 border-b px-3.5 py-3 sm:px-6", tone.bar)}>
      <div className="flex items-start gap-2.5">
        <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-[9px]", tone.iconBox)}>
          <AlertTriangle size={14} />
        </span>
        <div className="flex flex-col gap-0.5">
          <span className={cn("font-outfit text-[13px] font-semibold", tone.title)}>
            {isCritical
              ? "Critical incident — immediate supervisor review required"
              : "High priority incident — supervisor review required"}
          </span>
          <span className={cn("font-outfit text-[12px]", tone.subtitle)}>
            {isCritical
              ? "Must be reviewed and signed off by a supervisor immediately upon submission."
              : "Must be reviewed and signed off by a supervisor within 24 hours of submission."}
          </span>
        </div>
      </div>
      <span className={cn("shrink-0 rounded-full px-3 py-1 font-outfit text-[11px] font-bold whitespace-nowrap", tone.badge)}>
        {isCritical ? "CRITICAL PRIORITY" : "HIGH PRIORITY"}
      </span>
    </div>
  );
}
