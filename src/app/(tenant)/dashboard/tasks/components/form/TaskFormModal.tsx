"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ClipboardList } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import FileUploadField from "@/components/shared/form/FileUploadField";
import SelectField from "@/components/shared/form/SelectField";
import TextareaField from "@/components/shared/form/TextareaField";
import { ModalBody, ModalBodyContent } from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import type { TaskEntry } from "../../data";
import { TASK_PRIORITY_OPTIONS } from "../../taskFormOptions";
import { taskFormSchema, type TaskFormValues } from "../../taskFormSchema";
import ChecklistField from "./ChecklistField";
import RecurringFieldsSection from "./RecurringFieldsSection";
import TaskDetailsFields from "./TaskDetailsFields";

export interface TaskFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  defaultValues: TaskFormValues;
  editingTask?: TaskEntry;
  onSave: (values: TaskFormValues, existing?: TaskEntry) => void;
}

export default function TaskFormModal({ open, onOpenChange, mode, defaultValues, editingTask, onSave }: TaskFormModalProps) {
  const [wasOpen, setWasOpen] = useState(open);

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isDirty, isSubmitting, isSubmitted },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues,
  });

  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) reset(defaultValues);
  }

  const errorCount = Object.keys(errors).length;
  const showErrorBanner = isSubmitted && errorCount > 0;

  const submitTask = (values: TaskFormValues) => {
    onSave(values, editingTask);
    onOpenChange(false);
  };

  const stepProps = { control, register, errors, setValue };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="lg" tall isDirty={isDirty}>
      <form onSubmit={handleSubmit(submitTask)} className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<ClipboardList />}
          iconClassName="bg-secondary text-white"
          title={mode === "create" ? "New Task" : "Edit Task"}
          description="Create and assign task, add checklist, notes, and attachments."
        />

        <ModalBody unstyled className="min-h-0 flex-1">
          <ModalBodyContent className="bg-card">
            {showErrorBanner && (
              <div className="flex items-start gap-2.5 rounded-[12px] border border-critical/30 bg-critical-bg p-3.5">
                <AlertCircle size={16} className="mt-0.5 shrink-0 text-critical" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-outfit text-[13px] font-bold text-critical">
                    {errorCount} field{errorCount === 1 ? "" : "s"} need attention
                  </span>
                  <span className="font-outfit text-[12px] text-critical/80">
                    Complete the required fields below before saving this task.
                  </span>
                </div>
              </div>
            )}

            <TaskDetailsFields {...stepProps} />

            <Controller
              name="checklist"
              control={control}
              render={({ field }) => <ChecklistField value={field.value} onChange={field.onChange} />}
            />

            <TextareaField label="Notes" placeholder="Add a note or reminder for this task..." {...register("notesDraft")} />

            <Controller
              name="files"
              control={control}
              render={({ field }) => (
                <FileUploadField
                  label="Docs (Optional)"
                  accept=".pdf,.jpg,.jpeg,.png"
                  multiple
                  hint="PDF, JPG, PNG · Max 10MB"
                  value={field.value ?? []}
                  onChange={field.onChange}
                />
              )}
            />

            <Controller
              name="priority"
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Priority"
                  required
                  options={TASK_PRIORITY_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                  containerClassName="sm:max-w-[240px]"
                />
              )}
            />

            <RecurringFieldsSection {...stepProps} />
          </ModalBodyContent>
        </ModalBody>

        <ModalFooter
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>Cancel</DialogClose>
              <Button type="submit" variant="admin" disabled={isSubmitting}>
                {mode === "create" ? "Create Task" : "Save Changes"}
              </Button>
            </>
          }
        />
      </form>
    </Modal>
  );
}
