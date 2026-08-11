import Tags from "@/components/shared/Tags";
import type { LogEntryFormValues } from "../../logEntryFormSchema";

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">
        {label}
      </span>
      <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
        {value || "—"}
      </span>
    </div>
  );
}

export default function EntrySummaryCard({ values }: { values: LogEntryFormValues }) {
  const isDailyLog = values.recordType === "Daily Log";

  const status = values.flagForAttention
    ? "Flagged"
    : isDailyLog
      ? (values.submissionStatus ?? "Draft")
      : "Pending";

  const statusVariant = status === "Flagged" ? "danger" : status === "Submitted" ? "success" : "info";

  return (
    <div className="mt-auto flex flex-col gap-3 rounded-[12px] border border-border bg-card p-3.5">
      <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
        Entry Summary
      </span>

      <SummaryRow label="Type" value={values.recordType} />
      <SummaryRow label="Residence" value={values.residence} />

      {isDailyLog ? (
        <>
          <SummaryRow label="Client" value={values.client ?? ""} />
          <SummaryRow label="Shift" value={values.shift ?? ""} />
          <SummaryRow label="Staff" value={values.staff ?? ""} />
        </>
      ) : (
        <>
          <SummaryRow label="From" value={values.fromStaff ?? ""} />
          <SummaryRow label="To Shift" value={values.toShift ?? ""} />
          <SummaryRow
            label="Clients"
            value={values.relatedClients.length > 0 ? `${values.relatedClients.length} selected` : ""}
          />
        </>
      )}

      <div className="flex flex-col gap-0.5">
        <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">
          Status
        </span>
        <Tags variant={statusVariant} size="sm" shape="rounded" className="w-fit">
          {status.toUpperCase()}
        </Tags>
      </div>
    </div>
  );
}
