import { FileVideo } from "lucide-react";
import Link from "next/link";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import { expiryCadenceLabel, type TrainingCourse } from "../../data";
import StaffProgressTable from "../StaffProgressTable";

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-c-eee py-2.5 last:border-b-0">
      <span className="font-outfit text-[12px] text-muted-foreground">{label}</span>
      <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{value}</span>
    </div>
  );
}

export default function OverviewTab({ course }: { course: TrainingCourse }) {
  const completePercent = course.stats.assigned > 0 ? Math.round((course.stats.completed / course.stats.assigned) * 100) : 0;

  return (
    <div className="grid grid-cols-1 gap-[15px] lg:grid-cols-[1fr_320px]">
      <div className="flex flex-col gap-[15px]">
        {course.content.length > 0 && (
          <Card padding="p-5" className="gap-3">
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-[15px] font-semibold text-primary-navy-dark">Course Videos</h3>
              <Tags variant="info" size="sm">
                {course.content.filter((item) => item.type === "Video").length} videos
              </Tags>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {course.content
                .filter((item) => item.type === "Video")
                .map((item) => (
                  <div key={item.id} className="flex flex-col gap-2">
                    <div className="flex aspect-video items-center justify-center rounded-[10px] bg-muted text-muted-foreground">
                      <FileVideo size={22} />
                    </div>
                    <span className="line-clamp-2 font-outfit text-[12px] font-semibold text-primary-navy-dark">{item.title}</span>
                    <span className="font-outfit text-[11px] text-muted-foreground">{item.meta}</span>
                  </div>
                ))}
            </div>
          </Card>
        )}

        {course.description && (
          <Card padding="p-5" className="gap-2">
            <h3 className="font-heading text-[15px] font-semibold text-primary-navy-dark">Description</h3>
            <p className="font-outfit text-[13px] leading-relaxed text-muted-foreground">{course.description}</p>
          </Card>
        )}

        {course.learningObjectives.length > 0 && (
          <Card padding="p-5" className="gap-2.5">
            <h3 className="font-heading text-[15px] font-semibold text-primary-navy-dark">Learning Objectives</h3>
            <ul className="flex flex-col gap-2">
              {course.learningObjectives.map((objective) => (
                <li key={objective} className="flex items-start gap-2 font-outfit text-[13px] text-foreground">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-secondary" />
                  {objective}
                </li>
              ))}
            </ul>
          </Card>
        )}

        {course.staffProgress.length > 0 && (
          <StaffProgressTable title="Staff Training Progress" subtitle={`${course.stats.assigned} assigned`} data={course.staffProgress} />
        )}
      </div>

      <div className="flex flex-col gap-[15px]">
        <Card padding="p-5" className="gap-1">
          <h3 className="mb-2 font-heading text-[15px] font-semibold text-primary-navy-dark">Training Information</h3>
          <InfoRow label="Training Title" value={course.title} />
          <InfoRow label="Created On" value={course.createdOn} />
          <InfoRow label="Last Updated" value={course.lastUpdated} />
          <InfoRow label="Expiry / Renewal" value={expiryCadenceLabel(course)} />
          <InfoRow label="Status" value={course.status} />
          <InfoRow label="Mandatory" value={course.mandatory ? "Yes" : "No"} />
        </Card>

        <Card padding="p-5" className="items-center gap-3">
          <h3 className="self-start font-heading text-[15px] font-semibold text-primary-navy-dark">Progress Overview</h3>
          <div
            className="flex size-[120px] items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(var(--secondary) ${completePercent * 3.6}deg, var(--muted) 0deg)`,
            }}
          >
            <div className="flex size-[92px] flex-col items-center justify-center rounded-full bg-card">
              <span className="font-heading text-[20px] font-bold text-primary-navy-dark">{completePercent}%</span>
              <span className="font-outfit text-[10.5px] text-muted-foreground">Complete</span>
            </div>
          </div>
          <div className="grid w-full grid-cols-3 gap-2 text-center">
            <div className="flex flex-col">
              <span className="font-heading text-[15px] font-bold text-success">{course.stats.completed}</span>
              <span className="font-outfit text-[10.5px] text-muted-foreground">Completed</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-[15px] font-bold text-warning">{course.stats.inProgress}</span>
              <span className="font-outfit text-[10.5px] text-muted-foreground">In Progress</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-[15px] font-bold text-critical">{course.stats.overdue}</span>
              <span className="font-outfit text-[10.5px] text-muted-foreground">Overdue</span>
            </div>
          </div>
        </Card>

        {course.quizEnabled && course.quizQuestions.length > 0 && (
          <Card padding="p-5" className="gap-3">
            <h3 className="font-heading text-[15px] font-semibold text-primary-navy-dark">Quiz Summary</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col">
                <span className="font-heading text-[18px] font-bold text-primary-navy-dark">{course.quizSummary.totalQuestions}</span>
                <span className="font-outfit text-[10.5px] text-muted-foreground">Total Questions</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-[18px] font-bold text-primary-navy-dark">{course.quizSummary.passingScore}%</span>
                <span className="font-outfit text-[10.5px] text-muted-foreground">Passing Score</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-[18px] font-bold text-primary-navy-dark">{course.quizSummary.attemptsAllowed}</span>
                <span className="font-outfit text-[10.5px] text-muted-foreground">Attempts Allowed</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-[18px] font-bold text-primary-navy-dark">{course.quizSummary.averageScore}%</span>
                <span className="font-outfit text-[10.5px] text-muted-foreground">Average Score</span>
              </div>
            </div>
            <Link
              href={`/dashboard/training/${course.id}?tab=quiz`}
              className="font-outfit text-[12.5px] font-semibold text-secondary hover:underline"
            >
              View Quiz Details →
            </Link>
          </Card>
        )}
      </div>
    </div>
  );
}
