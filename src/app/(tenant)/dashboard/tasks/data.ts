export interface TaskStats {
  completionPercent: number;
  pendingTasks: number;
  overdueTasks: number;
  recurringTasksActive: number;
}

export const TASK_STATS: TaskStats = {
  completionPercent: 92,
  pendingTasks: 18,
  overdueTasks: 5,
  recurringTasksActive: 24,
};

export interface TaskCategorySummary {
  category: string;
  percent: number;
}

export const TASK_CATEGORY_SUMMARY: TaskCategorySummary[] = [
  { category: "Daily Checks", percent: 90 },
  { category: "Recurring", percent: 78 },
  { category: "Maintenance", percent: 82 },
];

export const TASK_CATEGORY_COMPLETION = 82;

export interface TaskStatusBreakdown {
  completed: number;
  pending: number;
  overdue: number;
}

export const TASK_STATUS_BREAKDOWN: TaskStatusBreakdown = {
  completed: 75,
  pending: 18,
  overdue: 5,
};

export interface TaskTrendPoint {
  label: string;
  value: number;
}

export const TASK_TREND: TaskTrendPoint[] = [
  { label: "May 12", value: 78 },
  { label: "May 19", value: 82 },
  { label: "May 26", value: 85 },
  { label: "Jun 2", value: 88 },
  { label: "Jun 9", value: 92 },
];

export const TASK_TREND_CHANGE = "12% Increase";

export type TaskStatus = "Completed" | "Pending" | "Overdue";
export type TaskPriority = "Low" | "Medium" | "High";

export interface TaskEntry {
  id: string;
  name: string;
  assigneeName: string;
  assigneeInitials: string;
  status: TaskStatus;
  progressCompleted: number;
  progressTotal: number;
  residence: string;
  priority: TaskPriority;
  dueDate: string;
  /** Full Create/Edit Task form snapshot (typed as TaskRecord in taskFormSchema.ts) — kept as unknown to avoid a circular import. */
  details?: unknown;
}

export const TASK_ENTRIES: TaskEntry[] = [
  {
    id: "task-1",
    name: "Morning Medication Rounds",
    assigneeName: "Sarah Jones",
    assigneeInitials: "SJ",
    status: "Completed",
    progressCompleted: 3,
    progressTotal: 3,
    residence: "Meadow View",
    priority: "High",
    dueDate: "Today",
  },
  {
    id: "task-2",
    name: "Fridge Temperature Check",
    assigneeName: "David Lee",
    assigneeInitials: "DL",
    status: "Pending",
    progressCompleted: 0,
    progressTotal: 1,
    residence: "Riverbend House",
    priority: "Medium",
    dueDate: "Today",
  },
  {
    id: "task-3",
    name: "Patient Vitals Recording",
    assigneeName: "Maria Chen",
    assigneeInitials: "MC",
    status: "Overdue",
    progressCompleted: 1,
    progressTotal: 4,
    residence: "Sunrise House",
    priority: "High",
    dueDate: "Yesterday",
  },
  {
    id: "task-4",
    name: "Weekly Fire Drill Check",
    assigneeName: "Sarah Jones",
    assigneeInitials: "SJ",
    status: "Pending",
    progressCompleted: 0,
    progressTotal: 10,
    residence: "Meadow View",
    priority: "Low",
    dueDate: "Jun 14",
  },
  {
    id: "task-5",
    name: "Fridge Temperature Check",
    assigneeName: "David Lee",
    assigneeInitials: "DL",
    status: "Completed",
    progressCompleted: 1,
    progressTotal: 1,
    residence: "Riverbend House",
    priority: "Medium",
    dueDate: "Today",
  },
  {
    id: "task-6",
    name: "Weekly Facility Safety Rounds",
    assigneeName: "Sarah Jones",
    assigneeInitials: "SJ",
    status: "Pending",
    progressCompleted: 2,
    progressTotal: 4,
    residence: "Maple Grove Residence",
    priority: "Medium",
    dueDate: "Every Monday",
    details: {
      residence: "Maple Grove Residence",
      roomArea: "Common areas & shared facilities",
      patientName: "",
      assignedStaffIds: ["stf-1"],
      assignedStaffNames: ["Sarah Jones"],
      title: "Weekly Facility Safety Rounds",
      description: "Weekly safety walkthrough covering kitchen, fire alarm points, bathrooms, and general maintenance.",
      checklist: [
        { id: "chk-1", label: "Kitchen Check", done: true },
        { id: "chk-2", label: "Fire Alarm Test", done: true },
        { id: "chk-3", label: "Bathroom Safety Check", done: false },
        { id: "chk-4", label: "General Maintenance Audit", done: false },
      ],
      notesDraft: "",
      files: [],
      recurringEnabled: true,
      frequency: "Weekly",
      rotation: "Rotating between assigned staff",
      endCondition: "After 12 occurrences",
      priority: "Medium",
      assigneeRole: "Head Nurse (RN)",
      residenceNote: "Common areas & shared facilities",
      frequencyNote: "Every Monday, 09:00",
      statusLabel: "Active",
      filesSnapshot: [
        { name: "Inspection-Report-W23.pdf", type: "PDF", size: "1.8 MB", uploadedDate: "Jul 15" },
        { name: "Kitchen-Photo.jpg", type: "JPG", size: "3.2 MB", uploadedDate: "Jul 15" },
      ],
      notesLog: [
        {
          authorName: "Sarah Jones",
          timestamp: "Jul 15 · 09:42",
          text: "Fire alarm in the west wing needs battery replacement — flagged to maintenance.",
        },
      ],
    },
  },
];

export const TASK_STAFF_FILTER_OPTIONS = [
  { value: "all", label: "All Staffs" },
  { value: "Sarah Jones", label: "Sarah Jones" },
  { value: "David Lee", label: "David Lee" },
  { value: "Maria Chen", label: "Maria Chen" },
];

export const TASK_RESIDENCE_FILTER_OPTIONS = [
  { value: "all", label: "All Residences" },
  { value: "Meadow View", label: "Meadow View" },
  { value: "Riverbend House", label: "Riverbend House" },
  { value: "Sunrise House", label: "Sunrise House" },
];

export const TASK_STATUS_FILTER_OPTIONS = [
  { value: "all", label: "All Status" },
  { value: "Completed", label: "Completed" },
  { value: "Pending", label: "Pending" },
  { value: "Overdue", label: "Overdue" },
];

export const TASK_PRIORITY_FILTER_OPTIONS = [
  { value: "all", label: "All Priorities" },
  { value: "Low", label: "Low" },
  { value: "Medium", label: "Medium" },
  { value: "High", label: "High" },
];
