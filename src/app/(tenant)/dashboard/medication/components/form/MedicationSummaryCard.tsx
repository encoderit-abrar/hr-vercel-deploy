import { Check, Clock, FileText, Pill, User } from "lucide-react";

import IconBox from "@/components/shared/IconBox";
import { cn } from "@/lib/utils";
import type { RecordAdministrationFormValues } from "../../recordAdministrationFormSchema";

export interface StatusMeta {
  label: string;
  bg: string;
  text: string;
}

/** Matches Figma node 547:9238's "Status" pill exactly for the Pending state;
 * other administration outcomes extrapolate from the app's existing
 * success/danger palette since Figma only shows the Pending sample. */
export const STATUS_META: Record<string, StatusMeta> = {
  Pending: { label: "Pending", bg: "#FBF3E9", text: "#B4791C" },
  Administered: { label: "Administered", bg: "#E9F5EE", text: "#2E8C58" },
  Refused: { label: "Refused", bg: "#FBEAEA", text: "#D64545" },
  Missed: { label: "Missed", bg: "#FBEAEA", text: "#D64545" },
  Held: { label: "Held", bg: "#EEF1F5", text: "#61758D" },
};

export function getStatusMeta(status: string): StatusMeta {
  return STATUS_META[status] ?? STATUS_META.Pending;
}

export function StatusPill({ status }: { status: string }) {
  const meta = getStatusMeta(status);
  return (
    <span
      className="rounded-full px-2.5 py-1 text-[11.5px] font-bold"
      style={{ backgroundColor: meta.bg, color: meta.text }}
    >
      {meta.label}
    </span>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Pill;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#EEF1F4] py-2.5 last:border-b-0">
      <span className="flex items-center gap-1.5 font-outfit text-[12px] text-[#9AA6B4]">
        <Icon size={13} className="shrink-0" />
        {label}
      </span>
      <span className="font-outfit text-[13px] font-semibold whitespace-pre-line text-[#1C2E4A]">
        {value || "—"}
      </span>
    </div>
  );
}

const RIGHTS: { field: keyof RecordAdministrationFormValues; label: string }[] = [
  { field: "identityVerified", label: "Right Resident" },
  { field: "medicationVerified", label: "Right Medication" },
  { field: "dosageVerified", label: "Right Dose" },
  { field: "routeVerified", label: "Right Route" },
  { field: "timeVerified", label: "Right Time" },
];

export default function MedicationSummaryCard({ values }: { values: RecordAdministrationFormValues }) {
  const statusLabel = values.administrationStatus || "Pending";
  const allVerified = RIGHTS.every((right) => values[right.field]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2.5">
        <IconBox
          bgColor="bg-[#E4F3F2]"
          size="size-8 shrink-0 !rounded-[10px]"
          className="pointer-events-none text-[#14807B]"
        >
          <FileText size={15} />
        </IconBox>
        <div className="flex flex-col">
          <span className="font-outfit text-[14px] font-bold text-primary-navy-dark">
            MAR Summary
          </span>
          <span className="font-outfit text-[11.5px] text-[#9AA6B4]">
            Live preview
          </span>
        </div>
      </div>

      <div className="overflow-hidden rounded-[16px] border border-border">
        <div className="flex flex-col gap-0.5 bg-primary-navy-dark p-4">
          <span className="font-outfit text-[14px] font-semibold text-white">
            {values.residentName || "Resident"}
          </span>
          <span className="font-outfit text-[12px] text-white/72">
            {values.residence || "Residence"} {values.residentRoom && `· ${values.residentRoom}`}
          </span>
        </div>

        <div className="flex flex-col gap-0 px-4 py-2">
          <SummaryRow
            icon={Pill}
            label="Medication"
            value={values.medication ? `${values.medication}${values.dosage ? `\n${values.dosage}` : ""}` : ""}
          />
          <SummaryRow
            icon={Clock}
            label="Schedule"
            value={
              values.recordType === "PRN"
                ? "As Needed"
                : values.scheduledTime
                  ? `${values.scheduledTime}`
                  : ""
            }
          />
          <div className="flex items-center justify-between gap-3 border-b border-[#EEF1F4] py-2.5 last:border-b-0">
            <span className="flex items-center gap-1.5 font-outfit text-[12px] text-[#9AA6B4]">
              <Check size={13} className="shrink-0" />
              Status
            </span>
            <StatusPill status={statusLabel} />
          </div>
          <SummaryRow icon={User} label="Administered By" value={values.administeredByName} />
        </div>
      </div>

      <div
        className={cn(
          "rounded-[14px] border p-3.5",
          allVerified ? "border-[#CDE9DA] bg-[#F1FAF6]" : "border-[#F0E4C9] bg-[#FDF9F0]",
        )}
      >
        <span
          className={cn(
            "font-outfit text-[13px] font-bold",
            allVerified ? "text-success" : "text-[#8A6414]",
          )}
        >
          Compliance
        </span>
        <p
          className={cn(
            "mt-1 font-outfit text-[12px]",
            allVerified ? "text-success" : "text-[#A98A4A]",
          )}
        >
          {allVerified
            ? "All safety checks confirmed. Ready to submit."
            : "Waiting for confirmation. Complete all required fields to finalize this record."}
        </p>
      </div>

      <div className="flex flex-col gap-1.5 rounded-[10px] border border-border bg-card p-3">
        {RIGHTS.map((right) => {
          const done = Boolean(values[right.field]);
          return (
            <div key={right.field} className="flex items-center gap-2">
              <span
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center rounded-full",
                  done ? "bg-success text-white" : "bg-muted text-muted-foreground",
                )}
              >
                <Check size={10} strokeWidth={3} />
              </span>
              <span className="font-outfit text-[12px] font-medium text-[#5A6B80]">
                {right.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
