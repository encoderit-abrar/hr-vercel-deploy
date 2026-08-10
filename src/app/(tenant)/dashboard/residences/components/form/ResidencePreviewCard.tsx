import { Building2, CheckCircle2, Home, Mail, MapPin, Phone, Users } from "lucide-react";
import type { ReactNode } from "react";

import Tags from "@/components/shared/Tags";
import type { TagVariant } from "../../../data";
import type { ResidenceFormValues } from "../../formSchema";

const LIFECYCLE_VARIANT: Record<string, TagVariant> = {
  Active: "success",
  Pending: "warning",
  Inactive: "neutral",
};

export default function ResidencePreviewCard() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-[8px] bg-[#E4F3F2] text-secondary dark:bg-[#123230] dark:text-[#2dd4bf] [&_svg]:size-3.5">
        <Building2 size={14} />
      </span>
      <div className="flex flex-col gap-0.5">
        <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
          Residence Preview
        </span>
        <span className="font-outfit text-[11.5px] text-muted-foreground">
          Live summary
        </span>
      </div>
    </div>
  );
}

export function ResidencePreviewSnapshot({
  values,
}: {
  values: ResidenceFormValues;
}) {
  const location =
    values.city && values.state
      ? `${values.city}, ${values.state}`
      : values.city || "Location not set yet";
  const beds = Number(values.totalBeds) || undefined;
  const available = Number(values.availableBeds) || undefined;
  const capacityLabel =
    beds !== undefined
      ? `${available !== undefined ? beds - available : beds} / ${beds}`
      : "Not set";

  const rows: { icon: ReactNode; label: string; value: ReactNode }[] = [
    { icon: <Home size={12} />, label: "Type", value: values.type },
    {
      icon: <CheckCircle2 size={12} />,
      label: "Status",
      value: (
        <Tags variant={LIFECYCLE_VARIANT[values.lifecycleStatus] ?? "neutral"} size="sm">
          {values.lifecycleStatus}
        </Tags>
      ),
    },
    { icon: <Phone size={12} />, label: "Phone", value: values.phone || "Not set" },
    { icon: <Mail size={12} />, label: "Email", value: values.email || "Not set" },
    { icon: <Users size={12} />, label: "Capacity", value: capacityLabel },
  ];

  return (
    <div className="flex flex-col divide-y divide-border overflow-hidden rounded-[14px] border border-border bg-card">
      <div className="relative flex flex-col gap-1.5 bg-gradient-to-br from-[#1C2E4A] to-[#24406B] p-4 text-white">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-[13px] bg-white/14">
          <Building2 size={18} />
        </span>
        <span className="font-outfit text-[16px] font-bold">
          {values.name || "New Residence"}
        </span>
        <span className="flex items-center gap-1.5 font-outfit text-[11.5px] text-white/70">
          <MapPin size={11} className="shrink-0" />
          {location}
        </span>
        <span className="absolute top-3.5 right-4 rounded-full bg-white/15 px-2.5 py-1 font-outfit text-[10px] font-bold tracking-wide text-white uppercase">
          {values.type}
        </span>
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
