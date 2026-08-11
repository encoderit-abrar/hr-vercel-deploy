import { z } from "zod";

import type { OpenShiftRequest, ScheduleEntry } from "./data";

export const SHIFT_TYPE_OPTIONS = [
  { value: "Morning", label: "Morning (07:00 – 15:00)", start: "07:00", end: "15:00" },
  { value: "Afternoon", label: "Afternoon (15:00 – 23:00)", start: "15:00", end: "23:00" },
  { value: "Night", label: "Night (23:00 – 07:00)", start: "23:00", end: "07:00" },
  { value: "Day", label: "Day (08:00 – 16:00)", start: "08:00", end: "16:00" },
  { value: "Custom", label: "Custom", start: "", end: "" },
];

export const ROLE_OPTIONS = [
  { value: "Head Nurse (RN)", label: "RN – Registered Nurse" },
  { value: "LPN Nurse", label: "LPN – Licensed Practical Nurse" },
  { value: "CNA", label: "CNA – Certified Nursing Assistant" },
  { value: "Caregiver", label: "Caregiver" },
  { value: "Support Worker", label: "Support Worker" },
  { value: "Facility Manager", label: "Facility Manager" },
];

export const BREAK_DURATION_OPTIONS = [
  { value: "None", label: "None" },
  { value: "15 minutes", label: "15 minutes" },
  { value: "30 minutes", label: "30 minutes" },
  { value: "45 minutes", label: "45 minutes" },
  { value: "60 minutes", label: "60 minutes" },
];

export const COVERAGE_LEVEL_OPTIONS = [
  { value: "Standard", label: "Standard" },
  { value: "Enhanced", label: "Enhanced" },
  { value: "Critical", label: "Critical" },
];

export const ASSIGNMENT_METHOD_OPTIONS = [
  { value: "Direct assignment", label: "Direct assignment" },
  { value: "Open to bid", label: "Open to bid" },
];

export const RECURRENCE_FREQUENCY_OPTIONS = [
  { value: "Daily", label: "Daily" },
  { value: "Weekly", label: "Weekly" },
  { value: "Bi-Weekly", label: "Bi-Weekly" },
  { value: "Monthly", label: "Monthly" },
];

export const RECURRENCE_STAFF_HANDLING_OPTIONS = [
  { value: "Same staff each time", label: "Same staff each time" },
  { value: "Reassign each time", label: "Reassign each time" },
  { value: "Leave open each time", label: "Leave open each time" },
];

export const ENDS_OPTIONS = [
  { value: "On a specific date", label: "On a specific date" },
  { value: "After a number of occurrences", label: "After a number of occurrences" },
  { value: "Never", label: "Never" },
];

export const AWARD_METHOD_OPTIONS = [
  { value: "Manager selects winner", label: "Manager selects winner" },
  { value: "First come, first served", label: "First come, first served" },
  { value: "Seniority-based", label: "Seniority-based" },
];

export const PRIORITY_OPTIONS = [
  { value: "Standard", label: "Standard" },
  { value: "High", label: "High" },
  { value: "Urgent", label: "Urgent" },
];

export const REMINDER_TIMING_OPTIONS = [
  { value: "1 hour before", label: "1 hour before" },
  { value: "24 hours before", label: "24 hours before" },
  { value: "48 hours before", label: "48 hours before" },
];

export const ESCALATION_CONTACT_OPTIONS = [
  { value: "Facility Manager", label: "Facility Manager" },
  { value: "Head Nurse", label: "Head Nurse" },
  { value: "Administrator", label: "Administrator" },
];

export const ELIGIBLE_ROLE_OPTIONS = [
  { value: "RN", label: "RN" },
  { value: "LPN", label: "LPN" },
  { value: "CNA", label: "CNA" },
  { value: "Caregiver", label: "Caregiver" },
];

export const NOTIFICATION_CHANNEL_OPTIONS = [
  { value: "In-app", label: "In-app" },
  { value: "Email", label: "Email" },
  { value: "SMS", label: "SMS" },
];

export const WEEKDAY_OPTIONS = [
  { value: "Sun", label: "S" },
  { value: "Mon", label: "M" },
  { value: "Tue", label: "T" },
  { value: "Wed", label: "W" },
  { value: "Thu", label: "T" },
  { value: "Fri", label: "F" },
  { value: "Sat", label: "S" },
];

const checklistItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  done: z.boolean(),
});

const assignedStaffSchema = z.object({
  id: z.string(),
  staffName: z.string().min(1),
  role: z.string(),
  residence: z.string(),
  initials: z.string(),
  avatarColor: z.string(),
  taskTitle: z.string().optional(),
  taskDescription: z.string().optional(),
  checklist: z.array(checklistItemSchema),
  note: z.string().optional(),
  docs: z.custom<File[]>().optional(),
  recurringTask: z.boolean(),
  taskRecurrenceFrequency: z.string().optional(),
  assignmentMethod: z.string().optional(),
  backupStaffId: z.string().optional(),
});

export type AssignedStaffEntry = z.infer<typeof assignedStaffSchema>;
export type ChecklistItem = z.infer<typeof checklistItemSchema>;

export const shiftFormSchema = z.object({
  // Step 1 — Shift Information
  residence: z.string().min(1, "Select a residence"),
  shiftType: z.string().min(1, "Select a shift type"),
  shiftDate: z.string().min(1, "Shift date is required"),
  requiredRole: z.string().min(1, "Select a required role"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  breakDuration: z.string().optional(),
  coverageLevel: z.string().optional(),
  shiftNotes: z.string().optional(),

  // Step 2 — Staff Assignment
  assignedStaff: z.array(assignedStaffSchema),

  // Step 3 — Open Shift
  isOpenShift: z.boolean(),
  eligibleRoles: z.array(z.string()),
  biddingDeadlineDate: z.string().optional(),
  biddingDeadlineTime: z.string().optional(),
  maxBids: z.string().optional(),
  priority: z.string().optional(),
  awardMethod: z.string().optional(),
  noteToBidders: z.string().optional(),

  // Step 4 — Recurring
  isRecurring: z.boolean(),
  recurrenceFrequency: z.string().optional(),
  recurrenceStaffHandling: z.string().optional(),
  repeatOnDays: z.array(z.string()),
  ends: z.string().optional(),
  endDate: z.string().optional(),
  occurrenceCount: z.string().optional(),
  recurrenceNotes: z.string().optional(),

  // Step 5 — Notifications
  notifyAssignedStaff: z.boolean(),
  notificationChannels: z.array(z.string()),
  reminderTiming: z.string().optional(),
  escalationContact: z.string().optional(),
  notifyOpenShiftBids: z.boolean(),
  sendShiftChangeAlerts: z.boolean(),
  customMessage: z.string().optional(),
});

export type ShiftFormValues = z.infer<typeof shiftFormSchema>;

export function createEmptyShiftFormValues(defaults?: {
  residence?: string;
  shiftDate?: string;
}): ShiftFormValues {
  const morning = SHIFT_TYPE_OPTIONS[0];

  return {
    residence: defaults?.residence ?? "",
    shiftType: morning.value,
    shiftDate: defaults?.shiftDate ?? "",
    requiredRole: "",
    startTime: morning.start,
    endTime: morning.end,
    breakDuration: "30 minutes",
    coverageLevel: "Standard",
    shiftNotes: "",

    assignedStaff: [],

    isOpenShift: false,
    eligibleRoles: [],
    biddingDeadlineDate: "",
    biddingDeadlineTime: "18:00",
    maxBids: "10",
    priority: "Standard",
    awardMethod: "Manager selects winner",
    noteToBidders: "",

    isRecurring: false,
    recurrenceFrequency: "Weekly",
    recurrenceStaffHandling: "Same staff each time",
    repeatOnDays: [],
    ends: "On a specific date",
    endDate: "",
    occurrenceCount: "10",
    recurrenceNotes: "",

    notifyAssignedStaff: true,
    notificationChannels: ["In-app", "Email"],
    reminderTiming: "24 hours before",
    escalationContact: "Facility Manager",
    notifyOpenShiftBids: true,
    sendShiftChangeAlerts: false,
    customMessage: "",
  };
}

export function createEmptyAssignedStaff(
  staff: Pick<AssignedStaffEntry, "staffName" | "role" | "residence" | "initials" | "avatarColor">,
): AssignedStaffEntry {
  return {
    id: `assign-${Date.now()}-${Math.round(Math.random() * 1000)}`,
    staffName: staff.staffName,
    role: staff.role,
    residence: staff.residence,
    initials: staff.initials,
    avatarColor: staff.avatarColor,
    taskTitle: "",
    taskDescription: "",
    checklist: [],
    note: "",
    docs: [],
    recurringTask: false,
    taskRecurrenceFrequency: "Daily",
    assignmentMethod: "Direct assignment",
    backupStaffId: "",
  };
}

export function scheduleEntryToShiftFormValues(entry: ScheduleEntry): ShiftFormValues {
  if (entry.details) return entry.details as ShiftFormValues;

  return {
    ...createEmptyShiftFormValues(),
    residence: entry.residence,
    shiftType: "Custom",
    shiftDate: entry.date,
    requiredRole: entry.role,
    startTime: entry.startTime,
    endTime: entry.endTime,
    assignedStaff: [
      createEmptyAssignedStaff({
        staffName: entry.staffName,
        role: entry.role,
        residence: entry.residence,
        initials: entry.initials,
        avatarColor: entry.avatarColor,
      }),
    ],
  };
}

export function openShiftToShiftFormValues(shift: OpenShiftRequest): ShiftFormValues {
  if (shift.details) return shift.details as ShiftFormValues;

  return {
    ...createEmptyShiftFormValues(),
    residence: shift.residence,
    shiftType: "Custom",
    shiftDate: shift.date,
    startTime: shift.startTime,
    endTime: shift.endTime,
    isOpenShift: true,
    eligibleRoles: [],
    maxBids: String(shift.activeBids || 10),
  };
}

export function shiftFormValuesToScheduleEntries(
  values: ShiftFormValues,
  existingEntryId?: string,
): ScheduleEntry[] {
  return values.assignedStaff.map((staff, index) => ({
    id: existingEntryId && index === 0 ? existingEntryId : `sch-${Date.now()}-${index}`,
    staffName: staff.staffName,
    initials: staff.initials,
    avatarColor: staff.avatarColor,
    role: staff.role || values.requiredRole,
    residence: values.residence,
    date: values.shiftDate,
    startTime: values.startTime,
    endTime: values.endTime,
    status: "On Shift",
    details: values,
  }));
}

export function shiftFormValuesToOpenShiftRequest(
  values: ShiftFormValues,
  existingId?: string,
): OpenShiftRequest | null {
  if (!values.isOpenShift) return null;

  const roleLabel = values.eligibleRoles[0] ?? values.requiredRole ?? "Staff";

  return {
    id: existingId ?? `open-${Date.now()}`,
    roleRequired: `${roleLabel} Required`,
    date: values.shiftDate,
    startTime: values.startTime,
    endTime: values.endTime,
    residence: values.residence,
    shiftPeriod: values.shiftType === "Custom" ? "Custom" : values.shiftType,
    activeBids: 0,
    details: values,
  };
}
