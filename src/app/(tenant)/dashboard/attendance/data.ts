export type VerificationMethod = "GPS" | "Selfie" | "Pending";
export type AttendanceStatus = "Completed" | "Late / Active" | "Missed";

export interface AttendanceRecord {
  id: string;
  staffName: string;
  initials: string;
  avatarColor: string;
  role: string;
  staffId: string;
  residence: string;
  shiftStart: string;
  shiftEnd: string;
  clockInTime: string | null;
  clockInLabel: string;
  clockOutTime: string | null;
  clockOutLabel: string;
  verification: VerificationMethod[];
  noVerification?: boolean;
  breakDuration: string | null;
  status: AttendanceStatus;
  /** Full manual-entry-modal snapshot for this record (typed as ManualEntryFormValues in manualEntryFormSchema.ts) — kept as unknown here to avoid a circular import. */
  details?: unknown;
}

export interface AttendanceStaffOption {
  id: string;
  name: string;
  role: string;
  residence: string;
  initials: string;
  avatarColor: string;
}

export interface AttendanceStats {
  clockedInNow: number;
  clockedInTrend: string;
  lateClockIns: number;
  missedShifts: number;
  overtimeHours: string;
  pendingCorrections: number;
}

export const ATTENDANCE_STATS: AttendanceStats = {
  clockedInNow: 128,
  clockedInTrend: "↑ 12% from average",
  lateClockIns: 14,
  missedShifts: 3,
  overtimeHours: "42.5h",
  pendingCorrections: 8,
};

export const DEFAULT_RANGE_START = "2023-10-12";

export const RESIDENCE_OPTIONS = [
  { value: "all", label: "All Residences" },
  { value: "Cedar Heights", label: "Cedar Heights" },
  { value: "Oakwood Care", label: "Oakwood Care" },
];

export const STAFF_TYPE_OPTIONS = [
  { value: "all", label: "All Staff" },
  { value: "RN", label: "RN" },
  { value: "LPN", label: "LPN" },
  { value: "CNA", label: "CNA" },
];

export const STAFF_DIRECTORY: AttendanceStaffOption[] = [
  { id: "stf-1", name: "Michael Smith", role: "LPN", residence: "Cedar Heights", initials: "MS", avatarColor: "#D9483C" },
  { id: "stf-2", name: "Jennifer Davis", role: "RN", residence: "Oakwood Care", initials: "JD", avatarColor: "#5C6B80" },
  { id: "stf-3", name: "Robert Wilson", role: "CNA", residence: "Cedar Heights", initials: "RW", avatarColor: "#B4805A" },
  { id: "stf-4", name: "Elena Okafor", role: "CNA", residence: "Cedar Heights", initials: "EO", avatarColor: "#7656D6" },
  { id: "stf-5", name: "David Cole", role: "LPN", residence: "Oakwood Care", initials: "DC", avatarColor: "#0E7C7B" },
  { id: "stf-6", name: "Elena Rodriguez", role: "Facility Manager", residence: "Cedar Heights", initials: "ER", avatarColor: "#2A5DA6" },
  { id: "stf-7", name: "Nina Larsen", role: "CNA", residence: "Oakwood Care", initials: "NL", avatarColor: "#7656D6" },
  { id: "stf-8", name: "Aisha Hale", role: "RN", residence: "Cedar Heights", initials: "AH", avatarColor: "#0E7C7B" },
];

export const REASON_CATEGORY_OPTIONS = [
  { value: "Forgot clock-in", label: "Forgot clock-in" },
  { value: "Forgot clock-out", label: "Forgot clock-out" },
  { value: "System error", label: "System error" },
  { value: "Device sync issue", label: "Device sync issue" },
  { value: "Other", label: "Other" },
];

export const REVIEWER_OPTIONS = [
  { value: "Elena Rodriguez · Facility Manager", label: "Elena Rodriguez · Facility Manager" },
  { value: "Aisha Hale · Head Nurse (RN)", label: "Aisha Hale · Head Nurse (RN)" },
];

export const SHIFT_OPTIONS = [
  { value: "Morning Shift · 07:00 - 15:00", label: "Morning Shift · 07:00 - 15:00", start: "07:00", end: "15:00" },
  { value: "Afternoon Shift · 15:00 - 23:00", label: "Afternoon Shift · 15:00 - 23:00", start: "15:00", end: "23:00" },
  { value: "Night Shift · 23:00 - 07:00", label: "Night Shift · 23:00 - 07:00", start: "23:00", end: "07:00" },
  { value: "Day Shift · 08:00 - 16:00", label: "Day Shift · 08:00 - 16:00", start: "08:00", end: "16:00" },
];

export const ATTENDANCE_RECORDS: AttendanceRecord[] = [
  {
    id: "att-1",
    staffName: "Michael Smith",
    initials: "MS",
    avatarColor: "#D9483C",
    role: "LPN",
    staffId: "4920",
    residence: "Cedar Heights",
    shiftStart: "07:00",
    shiftEnd: "15:00",
    clockInTime: "06:58",
    clockInLabel: "On-time",
    clockOutTime: "15:05",
    clockOutLabel: "Auto-clocked",
    verification: ["GPS", "Selfie"],
    breakDuration: "30m",
    status: "Completed",
  },
  {
    id: "att-2",
    staffName: "Jennifer Davis",
    initials: "JD",
    avatarColor: "#5C6B80",
    role: "RN",
    staffId: "2185",
    residence: "Oakwood Care",
    shiftStart: "08:00",
    shiftEnd: "16:00",
    clockInTime: "08:14",
    clockInLabel: "14m Late",
    clockOutTime: null,
    clockOutLabel: "Active",
    verification: ["GPS", "Pending"],
    breakDuration: null,
    status: "Late / Active",
    details: {
      staffName: "Jennifer Davis",
      staffId: "2185",
      staffRole: "RN",
      staffInitials: "JD",
      staffAvatarColor: "#5C6B80",
      residence: "Oakwood Care",
      shift: "Day Shift · 08:00 - 16:00",
      shiftStart: "08:00",
      shiftEnd: "16:00",
      originalClockIn: "08:14",
      originalClockOut: "",
      requestedClockIn: "08:00",
      requestedClockOut: "",
      breakMinutes: "",
      reasonCategory: "Device sync issue",
      reasonNotes: "Badge reader was offline at the Oakwood Care entrance; staff clocked in verbally with the charge nurse at 08:00.",
      evidenceFiles: [],
      approvalStatus: "Pending",
      assignedReviewer: "Elena Rodriguez · Facility Manager",
      submittedBy: "Admin · You",
      adminNote: "",
    },
  },
  {
    id: "att-3",
    staffName: "Robert Wilson",
    initials: "RW",
    avatarColor: "#B4805A",
    role: "CNA",
    staffId: "8841",
    residence: "Cedar Heights",
    shiftStart: "07:00",
    shiftEnd: "15:00",
    clockInTime: null,
    clockInLabel: "No-show",
    clockOutTime: null,
    clockOutLabel: "—",
    verification: [],
    noVerification: true,
    breakDuration: null,
    status: "Missed",
  },
  {
    id: "att-4",
    staffName: "Elena Okafor",
    initials: "EO",
    avatarColor: "#7656D6",
    role: "CNA",
    staffId: "3312",
    residence: "Cedar Heights",
    shiftStart: "23:00",
    shiftEnd: "07:00",
    clockInTime: "22:57",
    clockInLabel: "On-time",
    clockOutTime: "07:02",
    clockOutLabel: "Auto-clocked",
    verification: ["GPS", "Selfie"],
    breakDuration: "30m",
    status: "Completed",
  },
  {
    id: "att-5",
    staffName: "David Cole",
    initials: "DC",
    avatarColor: "#0E7C7B",
    role: "LPN",
    staffId: "6603",
    residence: "Oakwood Care",
    shiftStart: "06:00",
    shiftEnd: "14:00",
    clockInTime: "06:00",
    clockInLabel: "On-time",
    clockOutTime: "14:04",
    clockOutLabel: "Auto-clocked",
    verification: ["GPS", "Selfie"],
    breakDuration: "15m",
    status: "Completed",
  },
  {
    id: "att-6",
    staffName: "Nina Larsen",
    initials: "NL",
    avatarColor: "#7656D6",
    role: "CNA",
    staffId: "5567",
    residence: "Oakwood Care",
    shiftStart: "23:00",
    shiftEnd: "07:00",
    clockInTime: "23:12",
    clockInLabel: "12m Late",
    clockOutTime: "07:00",
    clockOutLabel: "Auto-clocked",
    verification: ["GPS", "Selfie"],
    breakDuration: "30m",
    status: "Late / Active",
    details: {
      staffName: "Nina Larsen",
      staffId: "5567",
      staffRole: "CNA",
      staffInitials: "NL",
      staffAvatarColor: "#7656D6",
      residence: "Oakwood Care",
      shift: "Night Shift · 23:00 - 07:00",
      shiftStart: "23:00",
      shiftEnd: "07:00",
      originalClockIn: "23:12",
      originalClockOut: "07:00",
      requestedClockIn: "23:00",
      requestedClockOut: "07:00",
      breakMinutes: "30",
      reasonCategory: "Forgot clock-in",
      reasonNotes: "Covered handover with outgoing shift before clocking in; was on-site and working from 23:00.",
      evidenceFiles: [],
      approvalStatus: "Pending",
      assignedReviewer: "Elena Rodriguez · Facility Manager",
      submittedBy: "Admin · You",
      adminNote: "",
    },
  },
  {
    id: "att-7",
    staffName: "Aisha Hale",
    initials: "AH",
    avatarColor: "#0E7C7B",
    role: "RN",
    staffId: "7742",
    residence: "Cedar Heights",
    shiftStart: "07:00",
    shiftEnd: "15:00",
    clockInTime: "06:59",
    clockInLabel: "On-time",
    clockOutTime: "15:40",
    clockOutLabel: "Auto-clocked",
    verification: ["GPS", "Selfie"],
    breakDuration: "30m",
    status: "Completed",
    details: {
      staffName: "Aisha Hale",
      staffId: "7742",
      staffRole: "RN",
      staffInitials: "AH",
      staffAvatarColor: "#0E7C7B",
      residence: "Cedar Heights",
      shift: "Morning Shift · 07:00 - 15:00",
      shiftStart: "07:00",
      shiftEnd: "15:00",
      originalClockIn: "06:59",
      originalClockOut: "15:40",
      requestedClockIn: "06:59",
      requestedClockOut: "15:00",
      breakMinutes: "30",
      reasonCategory: "System error",
      reasonNotes: "Auto clock-out failed to trigger at shift end; staff left at 15:00 as scheduled, confirmed with charge nurse.",
      evidenceFiles: [],
      approvalStatus: "Pending",
      assignedReviewer: "Elena Rodriguez · Facility Manager",
      submittedBy: "Admin · You",
      adminNote: "",
    },
  },
];
