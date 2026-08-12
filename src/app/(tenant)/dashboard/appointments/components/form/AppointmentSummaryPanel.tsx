import { CalendarClock, CheckCircle2, Circle } from "lucide-react";

import IconBox from "@/components/shared/IconBox";
import { cn } from "@/lib/utils";
import type { AppointmentFormValues } from "../../appointmentFormSchema";

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#EEF1F4] py-2.5 last:border-b-0 dark:border-border">
      <span className="font-outfit text-[12px] text-[#9AA6B4]">{label}</span>
      <span className="max-w-[55%] truncate text-right font-outfit text-[13px] font-semibold text-[#1C2E4A] dark:text-foreground">
        {value || "—"}
      </span>
    </div>
  );
}

export default function AppointmentSummaryPanel({ values }: { values: AppointmentFormValues }) {
  const checklist = [
    { label: "Type selected", done: Boolean(values.appointmentType) },
    { label: "Client linked", done: Boolean(values.clientName) },
    { label: "Date & time set", done: Boolean(values.date && values.time) },
    { label: "Status confirmed", done: Boolean(values.status) },
  ];
  const isReady = checklist.every((item) => item.done);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2.5">
        <IconBox
          bgColor="bg-secondary/10"
          size="size-8 shrink-0 !rounded-[10px]"
          className="pointer-events-none text-secondary"
        >
          <CalendarClock size={15} />
        </IconBox>
        <div className="flex flex-col">
          <span className="font-outfit text-[14px] font-bold text-primary-navy-dark">Appointment Preview</span>
          <span className="font-outfit text-[11.5px] text-[#9AA6B4]">Live preview</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-[16px] border border-border">
        <div className="flex flex-col gap-0.5 bg-primary-navy-dark p-4">
          <span className="font-outfit text-[13px] text-white/72">{values.residence || "Residence"}</span>
          <span className="truncate font-outfit text-[14px] font-semibold text-white">
            {values.appointmentType || "No type selected"}
          </span>
        </div>

        <div className="flex flex-col gap-0 px-4 py-2">
          <SummaryRow label="Client" value={values.clientName ?? ""} />
          <SummaryRow label="Assigned" value={values.assignedStaffName || "Unassigned"} />
          <SummaryRow label="Date" value={values.date ? new Date(values.date).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) : ""} />
          <SummaryRow label="Time" value={values.time ?? ""} />
        </div>
      </div>

      {isReady && (
        <div className="flex flex-col gap-1 rounded-[10px] border border-success/30 bg-success-bg p-3.5">
          <span className="flex items-center gap-1.5 font-outfit text-[12.5px] font-bold text-success">
            <CheckCircle2 size={13} />
            Ready to Submit
          </span>
          <p className="font-outfit text-[11.5px] text-success/85">
            All required details are complete. This appointment will route to the residence manager for approval.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-2 rounded-[10px] border border-border bg-card p-3.5">
        {checklist.map((item) => (
          <span
            key={item.label}
            className={cn(
              "flex items-center gap-1.5 font-outfit text-[12px]",
              item.done ? "text-success" : "text-muted-foreground",
            )}
          >
            {item.done ? <CheckCircle2 size={13} /> : <Circle size={13} />}
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}
