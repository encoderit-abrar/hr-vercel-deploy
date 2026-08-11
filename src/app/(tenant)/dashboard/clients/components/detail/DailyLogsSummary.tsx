import { NotebookPen } from "lucide-react";

interface DailyLogRow {
  date: string;
  shift: string;
  submitted: string;
  status: "Complete" | "In Review" | "Flagged";
}

const DAILY_LOGS: DailyLogRow[] = [
  { date: "Jun 10, 2024", shift: "Morning (7A–3P)", submitted: "7:42 AM", status: "Complete" },
  { date: "Jun 10, 2024", shift: "Evening (3P–11P)", submitted: "6:15 PM", status: "Complete" },
  { date: "Jun 9, 2024", shift: "Morning (7A–3P)", submitted: "8:03 AM", status: "In Review" },
  { date: "Jun 9, 2024", shift: "Night (11P–7A)", submitted: "11:58 PM", status: "Flagged" },
  { date: "Jun 8, 2024", shift: "Morning (7A–3P)", submitted: "7:30 AM", status: "Complete" },
  { date: "Jun 8, 2024", shift: "Evening (3P–11P)", submitted: "5:47 PM", status: "Complete" },
];

const STATUS_STYLES: Record<DailyLogRow["status"], string> = {
  Complete: "bg-success-bg text-success",
  "In Review": "bg-info-bg text-info",
  Flagged: "bg-critical-bg text-critical",
};

export default function DailyLogsSummary() {
  return (
    <div className="flex flex-col gap-3 border-t border-border pt-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-muted text-muted-foreground">
            <NotebookPen size={16} />
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="font-outfit text-[16px] font-bold text-primary-navy-dark">
              Daily Logs
            </span>
            <span className="font-outfit text-[13px] text-muted-foreground">
              Read-only summary of the client&apos;s recent daily activity logs.
            </span>
          </div>
        </div>
        <span className="shrink-0 rounded-[8px] bg-info-bg px-2.5 py-1 font-outfit text-[11px] font-semibold text-info">
          Read only
        </span>
      </div>

      <div className="overflow-hidden rounded-[12px] border border-border">
        <div className="grid grid-cols-4 gap-2 border-b border-border bg-muted/40 px-4 py-3">
          <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">
            Date
          </span>
          <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">
            Shift
          </span>
          <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">
            Submitted
          </span>
          <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">
            Status
          </span>
        </div>
        <div className="max-h-[236px] overflow-y-auto">
          {DAILY_LOGS.map((log, index) => (
            <div
              key={index}
              className="grid grid-cols-4 items-center gap-2 border-b border-border px-4 py-3 last:border-b-0"
            >
              <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
                {log.date}
              </span>
              <span className="font-outfit text-[13px] text-muted-foreground">{log.shift}</span>
              <span className="font-outfit text-[13px] text-muted-foreground">
                {log.submitted}
              </span>
              <span
                className={`w-fit rounded-full px-2.5 py-1 font-outfit text-[11px] font-semibold ${STATUS_STYLES[log.status]}`}
              >
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <span className="self-end font-outfit text-[12.5px] font-semibold text-secondary">
        View all daily logs →
      </span>
    </div>
  );
}
