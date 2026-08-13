"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import StaffProgressTable from "./components/StaffProgressTable";
import TrainingFormModal from "./components/form/TrainingFormModal";
import TrainingCourseRow from "./components/TrainingCourseRow";
import TrainingStatCards from "./components/TrainingStatCards";
import { TRAINING_COURSES, type TrainingCourse } from "./data";
import { createEmptyTrainingFormValues } from "./trainingFormSchema";

export default function TrainingPage() {
  const router = useRouter();
  const [courses, setCourses] = useState<TrainingCourse[]>(TRAINING_COURSES);
  const [formOpen, setFormOpen] = useState(false);

  const publishedCourse = courses[0];

  const handleSave = (course: TrainingCourse) => {
    setCourses((prev) => [course, ...prev]);
    router.push(`/dashboard/training/${course.id}?tab=overview`);
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Training">
        <Button type="button" variant="admin" onClick={() => setFormOpen(true)}>
          <Plus size={16} />
          Create Training
        </Button>
      </PageHeading>

      <TrainingStatCards stats={publishedCourse.stats} />

      <TrainingCourseRow courses={courses} />

      <StaffProgressTable
        title="Training Rollout — Post-Publish Overview"
        subtitle={`Live tracking after "${publishedCourse.title}" was published`}
        data={publishedCourse.staffProgress}
      />

      <TrainingFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        mode="create"
        defaultValues={createEmptyTrainingFormValues()}
        onSave={handleSave}
      />
    </div>
  );
}
