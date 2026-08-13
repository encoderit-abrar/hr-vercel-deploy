import { z } from "zod";

import type { TaskEntry, TaskStatus } from "./data";

const checklistItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  done: z.boolean(),
});

export const taskFormSchema = z
  .object({
    residence: z.string().min(1, "Residence is required"),
    roomArea: z.string().min(1, "Room / Area is required"),
    patientName: z.string().optional(),

    assignedStaffIds: z.array(z.string()).min(1, "Assign at least one staff member"),
    assignedStaffNames: z.array(z.string()),

    title: z.string().min(1, "Task title is required"),
    description: z.string().optional(),

    checklist: z.array(checklistItemSchema),
    notesDraft: z.string().optional(),
    files: z.custom<File[]>().optional(),

    priority: z.enum(["Low", "Medium", "High"]),

    recurringEnabled: z.boolean(),
    frequency: z.string().optional(),
    rotation: z.string().optional(),
    endCondition: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.recurringEnabled && !values.frequency) {
      ctx.addIssue({ path: ["frequency"], code: z.ZodIssueCode.custom, message: "Frequency is required for recurring tasks" });
    }
  });

export type TaskFormValues = z.infer<typeof taskFormSchema>;
export type ChecklistItemValue = z.infer<typeof checklistItemSchema>;

export interface FileEntry {
  name: string;
  type: string;
  size: string;
  uploadedDate: string;
}

export interface NoteEntry {
  authorName: string;
  timestamp: string;
  text: string;
}

/** The full record behind a task — a superset of the editable form values plus display-only fields the modal doesn't directly edit. */
export interface TaskRecord extends TaskFormValues {
  assigneeRole: string;
  residenceNote: string;
  frequencyNote: string;
  statusLabel: string;
  filesSnapshot: FileEntry[];
  notesLog: NoteEntry[];
}

export function createEmptyTaskFormValues(): TaskFormValues {
  return {
    residence: "",
    roomArea: "",
    patientName: "",
    assignedStaffIds: [],
    assignedStaffNames: [],
    title: "",
    description: "",
    checklist: [],
    notesDraft: "",
    files: [],
    priority: "Medium",
    recurringEnabled: false,
    frequency: "",
    rotation: "",
    endCondition: "",
  };
}

/** Always returns a full record — synthesizes reasonable defaults from the flat table row when no rich `details` snapshot exists yet. */
export function taskToRecord(task: TaskEntry): TaskRecord {
  if (task.details) return task.details as TaskRecord;

  return {
    ...createEmptyTaskFormValues(),
    residence: task.residence,
    assignedStaffNames: [task.assigneeName],
    title: task.name,
    checklist: Array.from({ length: task.progressTotal }, (_, index) => ({
      id: `chk-${index}`,
      label: `Checklist item ${index + 1}`,
      done: index < task.progressCompleted,
    })),
    priority: task.priority,
    assigneeRole: "",
    residenceNote: "",
    frequencyNote: task.dueDate,
    statusLabel: task.status,
    filesSnapshot: [],
    notesLog: [],
  };
}

export function taskToFormValues(task: TaskEntry): TaskFormValues {
  return taskToRecord(task);
}

function statusFromChecklist(values: TaskFormValues): TaskStatus {
  if (values.checklist.length === 0) return "Pending";
  const allDone = values.checklist.every((item) => item.done);
  return allDone ? "Completed" : "Pending";
}

export function applyChecklistAndNotes(
  task: TaskEntry,
  checklist: ChecklistItemValue[],
  notesLog: NoteEntry[],
  options?: { complete?: boolean },
): TaskEntry {
  const record = taskToRecord(task);
  const completed = checklist.filter((item) => item.done).length;
  const allDone = checklist.length > 0 && completed === checklist.length;
  const status: TaskStatus = options?.complete || allDone ? "Completed" : task.status === "Overdue" ? "Overdue" : "Pending";

  const updatedRecord: TaskRecord = { ...record, checklist, notesLog };

  return {
    ...task,
    status,
    progressCompleted: completed,
    progressTotal: checklist.length,
    details: updatedRecord,
  };
}

export function formValuesToTask(values: TaskFormValues, existing?: TaskEntry): TaskEntry {
  const existingRecord = existing?.details as TaskRecord | undefined;
  const completed = values.checklist.filter((item) => item.done).length;

  const record: TaskRecord = {
    ...values,
    assigneeRole: existingRecord?.assigneeRole ?? "",
    residenceNote: existingRecord?.residenceNote ?? values.roomArea,
    frequencyNote: existingRecord?.frequencyNote ?? "",
    statusLabel: statusFromChecklist(values),
    filesSnapshot:
      existingRecord?.filesSnapshot ??
      (values.files ?? []).map((file) => ({
        name: file.name,
        type: file.name.split(".").pop()?.toUpperCase() ?? "FILE",
        size: `${(file.size / 1024).toFixed(0)} KB`,
        uploadedDate: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" }),
      })),
    notesLog: existingRecord?.notesLog ?? [],
  };

  return {
    id: existing?.id ?? `task-${Date.now()}`,
    name: values.title,
    assigneeName: values.assignedStaffNames[0] ?? "Unassigned",
    assigneeInitials: (values.assignedStaffNames[0] ?? "—")
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase(),
    status: existing?.status ?? statusFromChecklist(values),
    progressCompleted: completed,
    progressTotal: values.checklist.length,
    residence: values.residence,
    priority: values.priority,
    dueDate: existing?.dueDate ?? (values.recurringEnabled ? values.frequency || "Recurring" : "—"),
    details: record,
  };
}
