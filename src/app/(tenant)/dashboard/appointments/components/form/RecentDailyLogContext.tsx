import { AlertTriangle, Info, Pill, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";
import type { RecentLogEntry, RecentLogTag } from "../../data";

const TAG_STYLES: Record<RecentLogTag, { icon: typeof Pill; className: string }> = {
  Medication: { icon: Pill, className: "bg-secondary/10 text-secondary" },
  Activity: { icon: Sparkles, className: "bg-success-bg text-success" },
  Behavior: { icon: AlertTriangle, className: "bg-warning-bg text-warning" },
  General: { icon: Info, className: "bg-muted text-muted-foreground" },
};

export interface RecentDailyLogContextProps {
  clientName?: string;
  entries: RecentLogEntry[];
  className?: string;
}

export default function RecentDailyLogContext({ clientName, entries, className }: RecentDailyLogContextProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-col gap-0.5">
        <h3 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Recent Daily Log Context</h3>
        <p className="font-outfit text-[12px] text-muted-foreground">
          {clientName ? `Recent care notes for ${clientName} relevant to this visit` : "Select a client to see recent care notes"}
        </p>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-[10px] border border-dashed border-border bg-muted/30 px-3.5 py-4 text-center font-outfit text-[12.5px] text-muted-foreground">
          No recent daily logs on file for this client.
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          {entries.map((entry) => {
            const style = TAG_STYLES[entry.tag];
            const Icon = style.icon;
            return (
              <div key={entry.id} className="flex gap-3 rounded-[10px] border border-border bg-card p-3">
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-[9px]",
                    style.className,
                  )}
                >
                  <Icon size={14} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                    <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
                      {entry.title}
                    </span>
                    <span className="shrink-0 font-outfit text-[11px] text-muted-foreground">
                      {entry.timestamp}
                    </span>
                  </div>
                  <p className="font-outfit text-[12px] text-muted-foreground">{entry.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
