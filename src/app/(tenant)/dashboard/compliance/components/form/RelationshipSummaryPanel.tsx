import { Link2 } from "lucide-react";

import { cn } from "@/lib/utils";
import type { LinkedRecordValue } from "../../complianceFindingSchema";
import { LINKABLE_RECORD_TYPES } from "../../complianceFormOptions";

export default function RelationshipSummaryPanel({ linkedRecords }: { linkedRecords: LinkedRecordValue[] }) {
  const primary = linkedRecords[0];
  const hasStaff = linkedRecords.some((record) => record.type === "Staff Record");
  const hasDocument = linkedRecords.some((record) => record.type === "Document");
  const hasClientRecord = linkedRecords.some((record) => record.type === "Client Record");

  const checklist = [
    { label: "Primary source linked", done: Boolean(primary) },
    { label: "Affected staff linked", done: hasStaff },
    { label: "Supporting document linked", done: hasDocument },
    { label: "Client care plan linked", done: hasClientRecord },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
          <Link2 size={15} />
        </span>
        <div className="flex flex-col">
          <span className="font-outfit text-[14px] font-bold text-primary-navy-dark">Relationship Summary</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">Records linked to this finding</span>
        </div>
      </div>

      <div className="flex flex-col divide-y divide-border overflow-hidden rounded-[14px] border border-border bg-card">
        <div className="flex items-center justify-between gap-2 px-4 py-2.5">
          <span className="font-outfit text-[12px] text-muted-foreground">Primary Source</span>
          <span className="max-w-[60%] truncate text-right font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
            {primary?.type ?? "—"}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 px-4 py-2.5">
          <span className="font-outfit text-[12px] text-muted-foreground">Total linked</span>
          <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{linkedRecords.length} records</span>
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-[14px] border border-border bg-card p-4">
        <span className="font-outfit text-[12.5px] font-bold text-primary-navy-dark">Linked By Type</span>
        {LINKABLE_RECORD_TYPES.map((type) => {
          const count = linkedRecords.filter((record) => record.type === type).length;
          if (count === 0) return null;
          return (
            <div key={type} className="flex items-center justify-between gap-2">
              <span className="font-outfit text-[12px] text-muted-foreground">{type}</span>
              <span className="font-outfit text-[12px] font-semibold text-primary-navy-dark">{count}</span>
            </div>
          );
        })}
        {linkedRecords.length === 0 && <span className="font-outfit text-[12px] text-muted-foreground">No records linked yet.</span>}
      </div>

      <div className="flex flex-col gap-2 rounded-[14px] border border-border bg-card p-4">
        <span className="font-outfit text-[12.5px] font-bold text-primary-navy-dark">Linking Checklist</span>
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
