import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import type { TrainingCourse } from "../../data";
import { HISTORY_ACTION_VARIANT } from "../../trainingFormOptions";

export default function HistoryTab({ course }: { course: TrainingCourse }) {
  return (
    <Card padding="p-5" className="gap-3">
      <h3 className="font-heading text-[15px] font-semibold text-primary-navy-dark">Activity History</h3>

      {course.history.length === 0 ? (
        <p className="py-8 text-center font-outfit text-[13px] text-muted-foreground">No activity recorded yet.</p>
      ) : (
        <div className="flex flex-col">
          {course.history.map((entry, index) => (
            <div key={entry.id} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span className="mt-1 size-2.5 shrink-0 rounded-full border-2 border-card bg-secondary ring-1 ring-secondary" />
                {index < course.history.length - 1 && <span className="w-px flex-1 bg-border" />}
              </div>
              <div className="flex flex-col gap-1 pb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">{entry.title}</span>
                  <Tags variant={HISTORY_ACTION_VARIANT[entry.action]} size="sm">{entry.action}</Tags>
                </div>
                <span className="font-outfit text-[12px] text-muted-foreground">{entry.description}</span>
                <span className="font-outfit text-[11px] text-muted-foreground">
                  {entry.actor ? `${entry.actor} · ` : ""}
                  {entry.timestamp}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
