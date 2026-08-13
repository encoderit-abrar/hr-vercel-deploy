import { GraduationCap } from "lucide-react";
import Link from "next/link";

import Card from "@/components/shared/Card";
import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import type { TrainingCourse } from "../data";
import { CARD_BADGE_VARIANT } from "../trainingFormOptions";

export default function TrainingCourseRow({ courses }: { courses: TrainingCourse[] }) {
  return (
    <Card padding="p-5" className="gap-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-[9px] bg-secondary/10 text-secondary">
          <GraduationCap size={16} />
        </span>
        <h2 className="font-heading text-base font-semibold text-primary-navy-dark">Training Courses</h2>
        <Tags variant="info" size="sm">{courses.length} courses</Tags>
      </div>

      <div className="flex items-stretch gap-4 overflow-x-auto pb-1 [scrollbar-width:thin]">
        {courses.map((course) => (
          <Card
            key={course.id}
            padding="p-4"
            className="w-[240px] shrink-0 gap-3 transition-shadow hover:shadow-md sm:w-[260px]"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-9 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
                <GraduationCap size={16} />
              </span>
              <Tags variant={CARD_BADGE_VARIANT[course.cardBadge]} size="sm">
                {course.cardBadge}
              </Tags>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="line-clamp-2 font-outfit text-[13.5px] font-bold text-primary-navy-dark">{course.title}</h3>
              <p className="line-clamp-2 font-outfit text-[12px] text-muted-foreground">{course.description}</p>
            </div>
            <Link href={`/dashboard/training/${course.id}`} className="mt-auto">
              <Button type="button" variant="admin-outline" className="w-full">
                {course.cardAction}
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </Card>
  );
}
