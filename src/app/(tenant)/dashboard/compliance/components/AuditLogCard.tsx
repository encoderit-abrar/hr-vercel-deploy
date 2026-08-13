import { History } from "lucide-react";

import Card from "@/components/shared/Card";
import type { AuditLogEntry } from "../data";

export interface AuditLogCardProps {
  entries: AuditLogEntry[];
}

export default function AuditLogCard({ entries }: AuditLogCardProps) {
  return (
    <Card padding="p-0" className="flex min-w-0 flex-1 flex-col gap-0">
      <div className="flex items-center gap-2.5 border-b border-border p-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
          <History size={15} />
        </span>
        <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Recent Activity / Audit Log</span>
      </div>

      <div className="flex flex-1 flex-col divide-y divide-border">
        {entries.map((entry) => (
          <div key={entry.id} className="flex items-start gap-2.5 px-4 py-3">
            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-secondary" />
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="font-outfit text-[12.5px] text-foreground">{entry.description}</span>
              <span className="font-outfit text-[11px] text-muted-foreground">
                {entry.timestamp} · {entry.actor}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
