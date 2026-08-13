import { ShieldCheck } from "lucide-react";

import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import type { ComplianceFindingFormValues } from "../../complianceFindingSchema";

const SEVERITY_VARIANT: Record<string, "danger" | "warning" | "cyan" | "info"> = {
  Critical: "danger",
  High: "warning",
  Medium: "cyan",
  Low: "info",
};

export default function LiveComplianceSummaryPanel({ values }: { values: ComplianceFindingFormValues }) {
  const checklist = [
    { label: "Category selected", done: Boolean(values.category) },
    { label: "Residence selected", done: Boolean(values.residence) },
    { label: "Evidence uploaded", done: (values.evidenceFiles?.length ?? 0) > 0 },
    { label: "Reviewer assigned", done: Boolean(values.reviewerId) },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
          <ShieldCheck size={15} />
        </span>
        <div className="flex flex-col">
          <span className="font-outfit text-[14px] font-bold text-primary-navy-dark">Live Compliance Summary</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">Updates as you fill the form</span>
        </div>
      </div>

      <div className="flex flex-col divide-y divide-border overflow-hidden rounded-[14px] border border-border bg-card">
        <div className="flex items-center justify-between gap-2 px-4 py-2.5">
          <span className="font-outfit text-[12.5px] font-bold text-primary-navy-dark">Finding Summary</span>
        </div>
        {[
          ["Category", values.category],
          ["Residence", values.residence],
          ["Client", values.clientName],
          ["Staff", values.staffIds?.length ? `${values.staffIds.length} linked` : "Not linked"],
        ].map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-2 px-4 py-2.5">
            <span className="font-outfit text-[12px] text-muted-foreground">{label}</span>
            <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{value || "—"}</span>
          </div>
        ))}
        <div className="flex items-center justify-between gap-2 px-4 py-2.5">
          <span className="font-outfit text-[12px] text-muted-foreground">Severity</span>
          {values.severity ? (
            <Tags variant={SEVERITY_VARIANT[values.severity] ?? "neutral"} size="sm">
              {values.severity}
            </Tags>
          ) : (
            <span className="font-outfit text-[12.5px] text-muted-foreground">—</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-[14px] border border-border bg-card p-4">
        <span className="font-outfit text-[12.5px] font-bold text-primary-navy-dark">Compliance Checklist</span>
        {checklist.map((item) => (
          <span
            key={item.label}
            className={cn(
              "flex items-center gap-1.5 font-outfit text-[12px]",
              item.done ? "text-secondary" : "text-muted-foreground",
            )}
          >
            <span className={cn("size-1.5 rounded-full", item.done ? "bg-secondary" : "bg-muted-foreground/40")} />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}
