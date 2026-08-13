import { CalendarClock, MapPin, ShieldAlert, User } from "lucide-react";
import type { ReactNode } from "react";

import Tags from "@/components/shared/Tags";
import type { IncidentFormValues } from "../../incidentFormSchema";

const SEVERITY_VARIANT: Record<string, "danger" | "warning" | "cyan" | "info"> = {
  Critical: "danger",
  High: "warning",
  Medium: "cyan",
  Low: "info",
};

const STATUS_VARIANT: Record<string, "neutral" | "info" | "cyan"> = {
  Draft: "neutral",
  Submitted: "info",
  "Under Investigation": "cyan",
};

export default function IncidentPreviewCard() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-[8px] bg-critical-bg text-critical [&_svg]:size-3.5">
        <ShieldAlert size={14} />
      </span>
      <div className="flex flex-col gap-0.5">
        <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">Incident Preview</span>
        <span className="font-outfit text-[11.5px] text-muted-foreground">Live summary</span>
      </div>
    </div>
  );
}

export function IncidentPreviewSnapshot({ values }: { values: IncidentFormValues }) {
  const rows: { icon: ReactNode; label: string; value: ReactNode }[] = [
    {
      icon: <ShieldAlert size={12} />,
      label: "Severity",
      value: values.severity ? (
        <Tags variant={SEVERITY_VARIANT[values.severity] ?? "neutral"} size="sm">
          {values.severity.toUpperCase()}
        </Tags>
      ) : (
        "Not set"
      ),
    },
    {
      icon: <User size={12} />,
      label: "Reported By",
      value: values.reportedByStaffName || "Not set",
    },
    {
      icon: <CalendarClock size={12} />,
      label: "Status",
      value: (
        <Tags variant={STATUS_VARIANT[values.investigationStatus] ?? "neutral"} size="sm">
          {values.investigationStatus}
        </Tags>
      ),
    },
  ];

  return (
    <div className="flex flex-col divide-y divide-border overflow-hidden rounded-[14px] border border-border bg-card">
      <div className="relative flex flex-col gap-1.5 bg-gradient-to-br from-[#1C2E4A] to-[#24406B] p-4 text-white">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-[13px] bg-white/14">
          <ShieldAlert size={18} />
        </span>
        <span className="font-outfit text-[16px] font-bold">{values.title || "New Incident"}</span>
        <span className="flex items-center gap-1.5 font-outfit text-[11.5px] text-white/70">
          <MapPin size={11} className="shrink-0" />
          {values.clientName ? `${values.clientName} · ${values.residence || "Residence not set"}` : values.residence || "Location not set yet"}
        </span>
        {values.category && (
          <span className="absolute top-3.5 right-4 max-w-[45%] truncate rounded-full bg-white/15 px-2.5 py-1 text-right font-outfit text-[10px] font-bold tracking-wide text-white uppercase">
            {values.category}
          </span>
        )}
      </div>

      <div className="flex flex-col p-4">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-2 border-b border-border py-2.5 text-[12.5px] last:border-b-0 last:pb-0"
          >
            <span className="flex items-center gap-1.5 text-muted-foreground">
              {row.icon}
              {row.label}
            </span>
            <span className="font-medium text-foreground">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
