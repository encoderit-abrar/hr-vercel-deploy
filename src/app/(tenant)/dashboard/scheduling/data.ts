export type ShiftStatus = "On Shift" | "Open" | "On Leave";

export interface ScheduleEntry {
  id: string;
  staffName: string;
  initials: string;
  avatarColor: string;
  role: string;
  residence: string;
  date: string; // ISO yyyy-mm-dd
  startTime: string; // "07:00"
  endTime: string; // "15:00"
  status: ShiftStatus;
  /** Full create/edit-modal snapshot for this shift (typed as ShiftFormValues in formSchema.ts) — kept as unknown here to avoid a circular import. */
  details?: unknown;
}

export interface ResidenceMeta {
  name: string;
  careLevelLabel: string;
}

export interface OpenShiftRequest {
  id: string;
  roleRequired: string;
  date: string;
  startTime: string;
  endTime: string;
  residence: string;
  shiftPeriod: string;
  activeBids: number;
  /** Full create/edit-modal snapshot for this shift (typed as ShiftFormValues in formSchema.ts) — kept as unknown here to avoid a circular import. */
  details?: unknown;
}

export interface StaffDirectoryOption {
  id: string;
  name: string;
  role: string;
  residence: string;
  initials: string;
  avatarColor: string;
}

export interface SwapRequest {
  id: string;
  staffName: string;
  initials: string;
  avatarColor: string;
  fromLabel: string;
  toLabel: string;
}

export interface ScheduleAlerts {
  understaffedShifts: number;
  understaffedResidence: string;
  complianceCoveredPercent: number;
  overtimeRiskStaff: number;
}

export const RESIDENCES: ResidenceMeta[] = [
  { name: "Pinecrest Manor", careLevelLabel: "Level 3 Care" },
  { name: "Oakwood Heights", careLevelLabel: "Memory Care" },
];

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

let entryId = 1;
function entry(
  staffName: string,
  role: string,
  residence: string,
  date: string,
  startTime: string,
  endTime: string,
  status: ShiftStatus,
  avatarColor: string,
): ScheduleEntry {
  return {
    id: `sch-${entryId++}`,
    staffName,
    initials: initialsOf(staffName),
    avatarColor,
    role,
    residence,
    date,
    startTime,
    endTime,
    status,
  };
}

// The default visible week — matches the Figma mock (Mon Oct 23 – Fri Oct 27, 2023)
export const DEFAULT_WEEK_START = "2023-10-23";
export const TODAY_ISO = "2023-10-27";

export const SCHEDULE_ENTRIES: ScheduleEntry[] = [
  // Pinecrest Manor
  entry("Sarah Jenkins", "Head Nurse (RN)", "Pinecrest Manor", "2023-10-23", "07:00", "15:00", "On Shift", "#2A5DA6"),
  entry("Sarah Jenkins", "Head Nurse (RN)", "Pinecrest Manor", "2023-10-24", "07:00", "15:00", "On Shift", "#2A5DA6"),
  entry("Marcus Smith", "Caregiver", "Pinecrest Manor", "2023-10-24", "15:00", "23:00", "On Shift", "#B4805A"),
  entry("Elena Okafor", "CNA", "Pinecrest Manor", "2023-10-24", "23:00", "07:00", "On Shift", "#7656D6"),
  entry("Jordan Bright", "Support Worker", "Pinecrest Manor", "2023-10-24", "09:00", "17:00", "Open", "#2A5DA6"),
  entry("Priya Kaur", "LPN Nurse", "Pinecrest Manor", "2023-10-24", "12:00", "20:00", "On Leave", "#0E7C7B"),
  entry("David Cole", "Caregiver", "Pinecrest Manor", "2023-10-24", "06:00", "14:00", "On Shift", "#B4805A"),
  entry("Aisha Hale", "Head Nurse (RN)", "Pinecrest Manor", "2023-10-24", "07:00", "15:00", "On Shift", "#0E7C7B"),
  entry("Liam Thompson", "Caregiver", "Pinecrest Manor", "2023-10-24", "15:00", "23:00", "On Shift", "#B4805A"),
  entry("Nina Larsen", "CNA", "Pinecrest Manor", "2023-10-24", "23:00", "07:00", "Open", "#7656D6"),
  entry("Omar Nguyen", "Support Worker", "Pinecrest Manor", "2023-10-24", "09:00", "17:00", "On Leave", "#2A5DA6"),
  entry("Grace Chen", "LPN Nurse", "Pinecrest Manor", "2023-10-24", "12:00", "20:00", "On Shift", "#0E7C7B"),
  entry("Jordan Bright", "Support Worker", "Pinecrest Manor", "2023-10-25", "09:00", "17:00", "Open", "#2A5DA6"),
  entry("Aaron Miller", "Head Nurse (RN)", "Pinecrest Manor", "2023-10-26", "07:00", "15:00", "On Shift", "#5C6B80"),
  entry("Sarah Jenkins", "Head Nurse (RN)", "Pinecrest Manor", "2023-10-27", "07:00", "15:00", "On Shift", "#2A5DA6"),

  // Oakwood Heights
  entry("Laura Peterson", "Caregiver", "Oakwood Heights", "2023-10-23", "08:00", "16:00", "On Shift", "#7656D6"),
  entry("Laura Peterson", "Caregiver", "Oakwood Heights", "2023-10-24", "08:00", "16:00", "On Shift", "#7656D6"),
  entry("Laura Peterson", "Caregiver", "Oakwood Heights", "2023-10-25", "08:00", "16:00", "On Shift", "#7656D6"),
  entry("Diane Richards", "Caregiver", "Oakwood Heights", "2023-10-26", "08:00", "16:00", "On Shift", "#0E7C7B"),
  entry("Laura Peterson", "Caregiver", "Oakwood Heights", "2023-10-27", "08:00", "16:00", "On Shift", "#7656D6"),
];

export function getEntriesFor(
  entries: ScheduleEntry[],
  residence: string,
  date: string,
): ScheduleEntry[] {
  return entries.filter((e) => e.residence === residence && e.date === date);
}

export function getEntriesForDate(entries: ScheduleEntry[], date: string): ScheduleEntry[] {
  return entries.filter((e) => e.date === date);
}

export const SCHEDULE_ALERTS: ScheduleAlerts = {
  understaffedShifts: 2,
  understaffedResidence: "Pinecrest Manor: Night Shift (2 Open)",
  complianceCoveredPercent: 100,
  overtimeRiskStaff: 4,
};

export const OPEN_SHIFTS: OpenShiftRequest[] = [
  {
    id: "open-1",
    roleRequired: "RN Required",
    date: "2023-10-28",
    startTime: "07:00",
    endTime: "15:00",
    residence: "Pinecrest Manor",
    shiftPeriod: "Morning",
    activeBids: 3,
  },
  {
    id: "open-2",
    roleRequired: "CNA Required",
    date: "2023-10-29",
    startTime: "23:00",
    endTime: "07:00",
    residence: "Oakwood Heights",
    shiftPeriod: "Night",
    activeBids: 0,
  },
  {
    id: "open-3",
    roleRequired: "LPN Required",
    date: "2023-10-30",
    startTime: "12:00",
    endTime: "20:00",
    residence: "Pinecrest Manor",
    shiftPeriod: "Afternoon",
    activeBids: 1,
  },
  {
    id: "open-4",
    roleRequired: "Support Worker Required",
    date: "2023-10-31",
    startTime: "09:00",
    endTime: "17:00",
    residence: "Oakwood Heights",
    shiftPeriod: "Morning",
    activeBids: 0,
  },
  {
    id: "open-5",
    roleRequired: "Caregiver Required",
    date: "2023-11-01",
    startTime: "15:00",
    endTime: "23:00",
    residence: "Pinecrest Manor",
    shiftPeriod: "Evening",
    activeBids: 2,
  },
];

export const STAFF_DIRECTORY: StaffDirectoryOption[] = [
  { id: "stf-1", name: "Sarah Jenkins", role: "Head Nurse (RN)", residence: "Pinecrest Manor", initials: "SJ", avatarColor: "#2A5DA6" },
  { id: "stf-2", name: "Marcus Smith", role: "Caregiver", residence: "Pinecrest Manor", initials: "MS", avatarColor: "#B4805A" },
  { id: "stf-3", name: "Elena Okafor", role: "CNA", residence: "Pinecrest Manor", initials: "EO", avatarColor: "#7656D6" },
  { id: "stf-4", name: "Priya Kaur", role: "LPN Nurse", residence: "Pinecrest Manor", initials: "PK", avatarColor: "#0E7C7B" },
  { id: "stf-5", name: "David Cole", role: "Caregiver", residence: "Pinecrest Manor", initials: "DC", avatarColor: "#B4805A" },
  { id: "stf-6", name: "Aisha Hale", role: "Head Nurse (RN)", residence: "Pinecrest Manor", initials: "AH", avatarColor: "#0E7C7B" },
  { id: "stf-7", name: "Liam Thompson", role: "Caregiver", residence: "Pinecrest Manor", initials: "LT", avatarColor: "#B4805A" },
  { id: "stf-8", name: "Nina Larsen", role: "CNA", residence: "Pinecrest Manor", initials: "NL", avatarColor: "#7656D6" },
  { id: "stf-9", name: "Omar Nguyen", role: "Support Worker", residence: "Pinecrest Manor", initials: "ON", avatarColor: "#2A5DA6" },
  { id: "stf-10", name: "Grace Chen", role: "LPN Nurse", residence: "Pinecrest Manor", initials: "GC", avatarColor: "#0E7C7B" },
  { id: "stf-11", name: "Aaron Miller", role: "Head Nurse (RN)", residence: "Pinecrest Manor", initials: "AM", avatarColor: "#5C6B80" },
  { id: "stf-12", name: "Laura Peterson", role: "Caregiver", residence: "Oakwood Heights", initials: "LP", avatarColor: "#7656D6" },
  { id: "stf-13", name: "Diane Richards", role: "Caregiver", residence: "Oakwood Heights", initials: "DR", avatarColor: "#0E7C7B" },
  { id: "stf-14", name: "Michael Brown", role: "CNA", residence: "Oakwood Heights", initials: "MB", avatarColor: "#E3A050" },
  { id: "stf-15", name: "David Lee", role: "Head Nurse (RN)", residence: "Oakwood Heights", initials: "DL", avatarColor: "#5A6BB4" },
];

export const SWAP_REQUESTS: SwapRequest[] = [
  {
    id: "swap-1",
    staffName: "Marcus T.",
    initials: "MT",
    avatarColor: "#0E7C7B",
    fromLabel: "Oct 30 Morning",
    toLabel: "Oct 31 Night",
  },
];
