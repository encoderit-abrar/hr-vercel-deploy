export interface CompletionCardProps {
  stepNumber: number;
  totalSteps: number;
}

export default function CompletionCard({ stepNumber, totalSteps }: CompletionCardProps) {
  const percent = Math.round((stepNumber / totalSteps) * 100);

  return (
    <div className="mt-auto rounded-[12px] border border-border bg-card p-3.5">
      <div className="flex items-center justify-between">
        <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
          Completion
        </span>
        <span className="font-outfit text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
          Step {stepNumber} of {totalSteps}
        </span>
      </div>
      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-secondary transition-[width]"
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="mt-2 block font-outfit text-[11px] font-semibold text-secondary">
        {percent}% complete
      </span>
    </div>
  );
}
