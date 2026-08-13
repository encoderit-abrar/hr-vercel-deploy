import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import Tags from "@/components/shared/Tags";
import type { TrainingCourse } from "../data";
import { TRAINING_STATUS_VARIANT } from "../trainingFormOptions";
import TrainingDetailActions from "./TrainingDetailActions";

export default function TrainingDetailHeader({ course }: { course: TrainingCourse }) {
  return (
    <div className="flex flex-col gap-3">
      <Link
        href="/dashboard/training"
        className="flex w-fit items-center gap-1.5 font-outfit text-[12.5px] font-semibold text-muted-foreground transition-colors hover:text-secondary"
      >
        <ArrowLeft size={14} />
        Back to Training
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-heading text-[22px] font-semibold text-primary sm:text-[26px]">{course.title}</h1>
            <Tags variant="neutral" size="sm">{course.code}</Tags>
            <Tags variant={TRAINING_STATUS_VARIANT[course.status]} size="sm">{course.status}</Tags>
            <Tags variant="cyan" size="sm">{course.category}</Tags>
            {course.required && <Tags variant="warning" size="sm">Required</Tags>}
          </div>
          <p className="font-outfit text-[12.5px] text-muted-foreground">
            Created by: <span className="font-semibold text-foreground">{course.createdBy}</span> · Created on:{" "}
            <span className="font-semibold text-foreground">{course.createdOn}</span>
          </p>
        </div>

        <TrainingDetailActions course={course} />
      </div>
    </div>
  );
}
