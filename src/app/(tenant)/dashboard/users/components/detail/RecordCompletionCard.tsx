export interface RecordCompletionCardProps {
  completedCount: number;
  totalSections: number;
}

export default function RecordCompletionCard({
  completedCount,
  totalSections,
}: RecordCompletionCardProps) {
  const percent = Math.round((completedCount / totalSections) * 100);

  return (
    <div className="mt-auto rounded-[12px] border border-border bg-card p-3.5">
      <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
        Record Completion
      </span>
      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-secondary transition-[width]"
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="mt-2 block font-outfit text-[11px] font-medium text-muted-foreground">
        {completedCount} of {totalSections} sections complete · {percent}%
      </span>
    </div>
  );
}
