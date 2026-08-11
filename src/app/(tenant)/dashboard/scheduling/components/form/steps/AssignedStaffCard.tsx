"use client";

import { ChevronDown, X } from "lucide-react";
import { Controller, type Control, type UseFormRegister } from "react-hook-form";

import FileUploadField from "@/components/shared/form/FileUploadField";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { cn } from "@/lib/utils";
import { STAFF_DIRECTORY } from "../../../data";
import {
  ASSIGNMENT_METHOD_OPTIONS,
  RECURRENCE_FREQUENCY_OPTIONS,
  type AssignedStaffEntry,
  type ShiftFormValues,
} from "../../../shiftFormSchema";
import TaskChecklist from "./TaskChecklist";

const BACKUP_STAFF_OPTIONS = STAFF_DIRECTORY.map((staff) => ({
  value: staff.id,
  label: `${staff.name} — ${staff.role}`,
}));

export interface AssignedStaffCardProps {
  control: Control<ShiftFormValues>;
  register: UseFormRegister<ShiftFormValues>;
  staff: AssignedStaffEntry;
  staffIndex: number;
  expanded: boolean;
  onToggleExpand: () => void;
  onRemove: () => void;
}

export default function AssignedStaffCard({
  control,
  register,
  staff,
  staffIndex,
  expanded,
  onToggleExpand,
  onRemove,
}: AssignedStaffCardProps) {
  const taskCount = staff.checklist.length;

  return (
    <div className="overflow-hidden rounded-[12px] border border-border bg-card shadow-[0px_4px_16px_-6px_rgba(16,42,67,0.14)]">
      <button
        type="button"
        onClick={onToggleExpand}
        className="flex w-full items-center gap-3 px-4 py-3.5 text-left"
      >
        <span
          className="flex size-9 shrink-0 items-center justify-center rounded-full font-outfit text-[12px] font-semibold text-white"
          style={{ backgroundColor: staff.avatarColor }}
        >
          {staff.initials}
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate font-outfit text-[14px] font-semibold text-primary-navy-dark">
            {staff.staffName}
          </span>
          <span className="truncate font-outfit text-[12px] text-muted-foreground">
            {staff.role}
            {staff.residence ? ` · ${staff.residence}` : ""}
          </span>
        </div>
        {taskCount > 0 && (
          <span className="shrink-0 rounded-full bg-secondary/10 px-2.5 py-1 font-outfit text-[11px] font-semibold text-secondary">
            {taskCount} task{taskCount === 1 ? "" : "s"}
          </span>
        )}
        <span
          role="button"
          tabIndex={-1}
          onClick={(event) => {
            event.stopPropagation();
            onRemove();
          }}
          aria-label="Remove staff"
          className="flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-critical/10 hover:text-critical"
        >
          <X size={14} />
        </span>
        <ChevronDown
          size={16}
          className={cn(
            "shrink-0 text-muted-foreground transition-transform",
            expanded && "rotate-180",
          )}
        />
      </button>

      {expanded && (
        <div className="flex flex-col gap-4 border-t border-border bg-muted/20 p-4">
          <span className="font-outfit text-[12.5px] font-bold text-foreground">
            Task Assignment
          </span>

          <TextField
            label="Task Title"
            placeholder="e.g., Morning medication round"
            {...register(`assignedStaff.${staffIndex}.taskTitle`)}
          />
          <TextareaField
            label="Task Description"
            placeholder="Describe what this staff member is responsible for during this shift…"
            {...register(`assignedStaff.${staffIndex}.taskDescription`)}
          />

          <div className="flex flex-col gap-2">
            <span className="font-outfit text-[13px] font-medium text-foreground">
              Task Checklist
            </span>
            <TaskChecklist control={control} staffIndex={staffIndex} />
          </div>

          <TextField
            label="Note"
            placeholder="Any special instructions for this task…"
            {...register(`assignedStaff.${staffIndex}.note`)}
          />

          <Controller
            name={`assignedStaff.${staffIndex}.docs`}
            control={control}
            render={({ field }) => (
              <FileUploadField
                label="Docs"
                multiple
                hint="PDF, DOCX, PNG · up to 10MB each"
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

          <Controller
            name={`assignedStaff.${staffIndex}.recurringTask`}
            control={control}
            render={({ field }) => (
              <SwitchField
                label="Recurring task"
                description="Repeat this task on the shift's schedule"
                checked={field.value}
                onCheckedChange={field.onChange}
                containerClassName="rounded-[10px] border border-border bg-card p-3.5"
                switchClassName="data-checked:bg-secondary"
              />
            )}
          />

          {staff.recurringTask && (
            <Controller
              name={`assignedStaff.${staffIndex}.taskRecurrenceFrequency`}
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Task Recurrence"
                  options={RECURRENCE_FREQUENCY_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Controller
              name={`assignedStaff.${staffIndex}.assignmentMethod`}
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Assignment Method"
                  options={ASSIGNMENT_METHOD_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />
            <Controller
              name={`assignedStaff.${staffIndex}.backupStaffId`}
              control={control}
              render={({ field }) => (
                <SelectField
                  label="Backup / On-call"
                  placeholder="Select backup staff"
                  options={BACKUP_STAFF_OPTIONS}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              )}
            />
          </div>
        </div>
      )}
    </div>
  );
}
