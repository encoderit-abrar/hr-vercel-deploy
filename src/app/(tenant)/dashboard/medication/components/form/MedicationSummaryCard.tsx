import { Check } from "lucide-react";

import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import type { RecordAdministrationFormValues } from "../../recordAdministrationFormSchema";

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border py-2.5 last:border-b-0">
      <span className="font-outfit text-[12px] text-muted-foreground">{label}</span>
      <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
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
      <div className="overflow-hidden rounded-[16px] border border-border">
        <div className="flex flex-col gap-0.5 bg-primary-navy-dark p-4">
          <span className="font-outfit text-[14px] font-semibold text-white">
            {values.residentName || "Resident"}
          </span>
          <span className="font-outfit text-[12px] text-white/70">
            {values.residence || "Residence"} {values.residentRoom && `· ${values.residentRoom}`}
          </span>
        </div>

        <div className="flex flex-col gap-0 px-4 py-2">
          <SummaryRow
            label="Medication"
            value={values.medication ? `${values.medication}${values.dosage ? ` ${values.dosage}` : ""}` : ""}
          />
          <SummaryRow
            label="Schedule"
            value={
              values.recordType === "PRN"
                ? "As Needed"
                : values.scheduledTime
                  ? `${values.scheduledTime}`
                  : ""
            }
          />
          <div className="flex items-center justify-between gap-3 border-b border-border py-2.5 last:border-b-0">
            <span className="font-outfit text-[12px] text-muted-foreground">Status</span>
            <Tags
              variant={statusLabel === "Administered" ? "success" : statusLabel === "Pending" ? "warning" : "info"}
              size="sm"
              shape="pill"
            >
              {statusLabel}
            </Tags>
          </div>
          <SummaryRow label="Administered By" value={values.administeredByName} />
        </div>
      </div>

      <div
        className={cn(
          "rounded-[14px] border p-3.5",
          allVerified ? "border-[#CDE9DA] bg-[#F1FAF6]" : "border-[#EEDDBB] bg-[#FDF7EA]",
        )}
      >
        <span className={cn("font-outfit text-[13px] font-bold", allVerified ? "text-success" : "text-[#A98A4A]")}>
          Compliance
        </span>
        <p className={cn("mt-1 font-outfit text-[12px]", allVerified ? "text-success" : "text-[#A98A4A]")}>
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
              <span className="font-outfit text-[12px] font-medium text-foreground">{right.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
