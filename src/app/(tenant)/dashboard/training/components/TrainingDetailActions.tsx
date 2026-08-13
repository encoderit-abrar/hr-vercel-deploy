"use client";

import { Pencil, UserPlus2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { TrainingCourse } from "../data";
import TrainingFormModal from "./form/TrainingFormModal";
import { trainingToFormValues } from "../trainingFormSchema";

export default function TrainingDetailActions({ course }: { course: TrainingCourse }) {
  const router = useRouter();
  const [editOpen, setEditOpen] = useState(false);

  const handleSave = (updated: TrainingCourse) => {
    Object.assign(course, updated);
    router.refresh();
  };

  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
      <Link href={`/dashboard/training/${course.id}?tab=assignments`}>
        <Button type="button" variant="admin-outline">
          <UserPlus2 size={15} />
          Assign Training
        </Button>
      </Link>
      <Button type="button" variant="admin" onClick={() => setEditOpen(true)}>
        <Pencil size={15} />
        Edit Training
      </Button>

      <TrainingFormModal
        open={editOpen}
        onOpenChange={setEditOpen}
        mode="edit"
        defaultValues={trainingToFormValues(course)}
        editingCourse={course}
        onSave={handleSave}
      />
    </div>
  );
}
