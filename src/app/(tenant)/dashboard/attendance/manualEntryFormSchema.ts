import { z } from "zod";

import type { AttendanceRecord, AttendanceStatus } from "./data";

export const APPROVAL_STATUS_OPTIONS = ["Pending", "Approved", "Rejected"] as const;
export type ApprovalStatus = (typeof APPROVAL_STATUS_OPTIONS)[number];

export const manualEntryFormSchema = z.object({
  // Step 1 — Attendance Details
  staffName: z.string().min(1, "Select a staff member"),
  staffId: z.string().optional(),
  staffRole: z.string().optional(),
  staffInitials: z.string().optional(),
  staffAvatarColor: z.string().optional(),
  residence: z.string().min(1, "Select a residence"),
  shift: z.string().min(1, "Select a shift"),
  shiftStart: z.string().optional(),
  shiftEnd: z.string().optional(),

  // Step 2 — Time Correction
  originalClockIn: z.string().optional(),
  originalClockOut: z.string().optional(),
  requestedClockIn: z.string().min(1, "Requested clock-in time is required"),
  requestedClockOut: z.string().min(1, "Requested clock-out time is required"),
  breakMinutes: z.string().optional(),

  // Step 3 — Reason & Evidence
  reasonCategory: z.string().min(1, "Select a reason category"),
  reasonNotes: z.string().min(1, "Reason notes are required"),
  evidenceFiles: z.custom<File[]>().optional(),

  // Step 4 — Approval
  approvalStatus: z.enum(APPROVAL_STATUS_OPTIONS),
  assignedReviewer: z.string().optional(),
  submittedBy: z.string(),
  adminNote: z.string().optional(),
});

export type ManualEntryFormValues = z.infer<typeof manualEntryFormSchema>;

export function createEmptyManualEntryFormValues(): ManualEntryFormValues {
  return {
    staffName: "",
    staffId: "",
    staffRole: "",
    staffInitials: "",
    staffAvatarColor: "",
    residence: "",
    shift: "",
    shiftStart: "",
    shiftEnd: "",

    originalClockIn: "",
    originalClockOut: "",
    requestedClockIn: "",
    requestedClockOut: "",
    breakMinutes: "",

    reasonCategory: "",
    reasonNotes: "",
    evidenceFiles: [],

    approvalStatus: "Pending",
    assignedReviewer: "",
    submittedBy: "Admin · You",
    adminNote: "",
  };
}

/** Formats a 24-hour "HH:MM" string as "hh:MM AM/PM" for display only — storage always stays 24-hour. */
export function formatTime12h(time: string | null | undefined): string {
  if (!time) return "—";
  const [hourStr, minute] = time.split(":");
  const hour = Number(hourStr);
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${String(displayHour).padStart(2, "0")}:${minute} ${period}`;
}

export function attendanceRecordToFormValues(record: AttendanceRecord): ManualEntryFormValues {
  if (record.details) return record.details as ManualEntryFormValues;

  return {
    ...createEmptyManualEntryFormValues(),
    staffName: record.staffName,
    staffId: record.staffId,
    staffRole: record.role,
    staffInitials: record.initials,
    staffAvatarColor: record.avatarColor,
    residence: record.residence,
    shift: `${record.shiftStart} - ${record.shiftEnd}`,
    shiftStart: record.shiftStart,
    shiftEnd: record.shiftEnd,
    originalClockIn: record.clockInTime ?? "",
    originalClockOut: record.clockOutTime ?? "",
    requestedClockIn: record.clockInTime ?? "",
    requestedClockOut: record.clockOutTime ?? "",
    breakMinutes: record.breakDuration?.replace(/[^\d]/g, "") ?? "",
  };
}

export function manualEntryFormValuesToAttendanceRecord(
  values: ManualEntryFormValues,
  existing?: AttendanceRecord,
): AttendanceRecord {
  const clockInTime = values.requestedClockIn;
  const clockOutTime = values.requestedClockOut;

  const statusFromApproval: AttendanceStatus =
    values.approvalStatus === "Rejected"
      ? "Missed"
      : clockOutTime
        ? "Completed"
        : "Late / Active";

  return {
    id: existing?.id ?? `att-${Date.now()}`,
    staffName: values.staffName,
    initials: values.staffInitials || existing?.initials || "?",
    avatarColor: values.staffAvatarColor || existing?.avatarColor || "#5C6B80",
    role: values.staffRole || existing?.role || "",
    staffId: values.staffId || existing?.staffId || "",
    residence: values.residence,
    shiftStart: values.shiftStart || existing?.shiftStart || "",
    shiftEnd: values.shiftEnd || existing?.shiftEnd || "",
    clockInTime,
    clockInLabel: "Corrected",
    clockOutTime: clockOutTime || null,
    clockOutLabel: clockOutTime ? "Corrected" : "Active",
    verification: existing?.verification ?? [],
    noVerification: existing?.noVerification,
    breakDuration: values.breakMinutes ? `${values.breakMinutes}m` : null,
    status: statusFromApproval,
    details: values,
  };
}
