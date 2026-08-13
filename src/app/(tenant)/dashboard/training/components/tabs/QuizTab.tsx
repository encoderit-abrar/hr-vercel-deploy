import { Check } from "lucide-react";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import type { TrainingCourse } from "../../data";

function SummaryStat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col">
      <span className="font-heading text-[20px] font-bold text-primary-navy-dark">{value}</span>
      <span className="font-outfit text-[11px] text-muted-foreground">{label}</span>
    </div>
  );
}

export default function QuizTab({ course }: { course: TrainingCourse }) {
  return (
    <div className="flex flex-col gap-[15px]">
      <Card padding="p-5" className="gap-1">
        <h3 className="font-heading text-[15px] font-semibold text-primary-navy-dark">
          {course.title} Assessment
        </h3>
        <p className="mb-2 font-outfit text-[12px] text-muted-foreground">
          {course.quizSummary.totalQuestions} questions · Mixed format
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <SummaryStat label="Total Questions" value={course.quizSummary.totalQuestions} />
          <SummaryStat label="Passing Score" value={`${course.quizSummary.passingScore}%`} />
          <SummaryStat label="Attempts Allowed" value={course.quizSummary.attemptsAllowed} />
          <SummaryStat label="Average Score" value={`${course.quizSummary.averageScore}%`} />
        </div>
      </Card>

      {!course.quizEnabled || course.quizQuestions.length === 0 ? (
        <Card padding="p-5">
          <p className="py-8 text-center font-outfit text-[13px] text-muted-foreground">
            {course.quizEnabled ? "No quiz questions added yet." : "Quiz is not enabled for this training."}
          </p>
        </Card>
      ) : (
        course.quizQuestions.map((question) => (
          <Card key={question.id} padding="p-5" className="gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[11px] font-bold text-secondary">
                {question.number}
              </span>
              <p className="flex-1 font-outfit text-[13.5px] font-semibold text-primary-navy-dark">{question.question}</p>
              <Tags variant="info" size="sm">{question.type}</Tags>
            </div>
            <div className="flex flex-col gap-2 pl-8">
              {question.options.map((option) => {
                const isCorrect = option === question.correctAnswer;
                return (
                  <div
                    key={option}
                    className={cn(
                      "flex items-center gap-2 rounded-[8px] border px-3 py-2 font-outfit text-[12.5px]",
                      isCorrect
                        ? "border-success/40 bg-success-bg text-success"
                        : "border-c-eee text-foreground",
                    )}
                  >
                    {isCorrect && <Check size={13} className="shrink-0" />}
                    {option}
                  </div>
                );
              })}
            </div>
          </Card>
        ))
      )}
    </div>
  );
}
