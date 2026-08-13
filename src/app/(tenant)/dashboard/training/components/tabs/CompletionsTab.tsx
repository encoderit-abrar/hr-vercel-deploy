import Card from "@/components/shared/Card";
import type { TrainingCourse } from "../../data";
import StaffProgressTable from "../StaffProgressTable";

export default function CompletionsTab({ course }: { course: TrainingCourse }) {
  const completePercent = course.stats.assigned > 0 ? Math.round((course.stats.completed / course.stats.assigned) * 100) : 0;

  return (
    <div className="flex flex-col gap-[15px]">
      <Card padding="p-5" className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
            {course.stats.completed} of {course.stats.assigned} staff have completed this training
          </p>
          <span className="font-outfit text-[13px] font-bold text-secondary">{completePercent}% complete</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-secondary transition-all" style={{ width: `${completePercent}%` }} />
        </div>
      </Card>

      <StaffProgressTable data={course.staffProgress} />
    </div>
  );
}
