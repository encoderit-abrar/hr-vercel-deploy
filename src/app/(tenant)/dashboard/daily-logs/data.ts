export type ShiftPeriod = "Morning" | "Afternoon" | "Evening" | "Night";
export type LogType = "Care Note" | "Sleep / Mood" | "Medication Follow-up" | "Behavior Alert";
export type LogStatus = "Submitted" | "Draft" | "Flagged";

export interface DailyLogEntry {
  id: string;
  residentName: string;
  residentId: string;
  residence: string;
  unit: string | null;
  submittedAt: string;
  shift: ShiftPeriod;
  logType: LogType;
  submittedByName: string;
  submittedByInitials: string;
  submittedByColor: string;
  status: LogStatus;
  /** Full log-entry-modal snapshot (typed as LogEntryFormValues in logEntryFormSchema.ts) — kept as unknown to avoid a circular import. */
  details?: unknown;
}

export interface DailyLogStats {
  logsToday: number;
  activeHandovers: number;
  flaggedNotes: number;
  draftLogs: number;
}

export const DAILY_LOG_STATS: DailyLogStats = {
  logsToday: 86,
  activeHandovers: 3,
  flaggedNotes: 5,
  draftLogs: 12,
};

export type HandoverStatus = "Pending" | "Acknowledged";

export interface HandoverAlert {
  alertingCount: number;
  fromShift: string;
  toShift: string;
  title: string;
  description: string;
  fromStaff: string;
  toStaff: string;
  updatedLabel: string;
  status: HandoverStatus;
  /** Full log-entry-modal snapshot (typed as LogEntryFormValues in logEntryFormSchema.ts) — kept as unknown to avoid a circular import. */
  details?: unknown;
}

export const CURRENT_HANDOVER: HandoverAlert = {
  alertingCount: 3,
  fromShift: "Morning",
  toShift: "Evening Shift",
  title: "Urgent Medication Follow-up",
  description: "Client John D. refused evening insulin. Monitor glucose every 2 hours.",
  fromStaff: "Sarah Williams",
  toStaff: "Marcus Chen",
  updatedLabel: "Updated 20 mins ago",
  status: "Pending",
  details: {
    recordType: "Shift Handover",
    residence: "Oak Haven",
    client: "",
    shift: "",
    staff: "",
    fromStaff: "Sarah Williams",
    toShift: "Morning → Evening Shift",
    relatedClients: ["Client John D."],
    mood: "",
    sleep: "",
    hygiene: "",
    meals: "",
    activities: "",
    communityOuting: false,
    outingNotes: "",
    behaviorNotes: "",
    appointmentNotes: "",
    wellnessCheckCompleted: false,
    bedCheckCompleted: false,
    voiceNote: [],
    attachment: [],
    submissionStatus: "Draft",
    importantNotes: "Client John D. refused evening insulin. Monitor glucose every 2 hours.",
    medicationReminder: "Client requires insulin check every 2 hours.",
    behaviorAlert: "",
    followUpRequired: true,
    assignedToStaff: "Marcus Chen",
    priority: "Urgent",
    taskNotes: "Monitor glucose levels every 2 hours and log results.",
    flagForAttention: true,
    flagCategory: "Medication",
    flagNote: "Client John D. refused evening insulin.",
  },
};

export type PriorityNoteCategory = "Medication" | "Behavior Alert" | "Care Follow-up" | "General";

export interface PriorityNote {
  id: string;
  category: PriorityNoteCategory;
  text: string;
}

export interface DirectoryClient {
  id: string;
  name: string;
  residence: string;
}

export interface DirectoryStaff {
  id: string;
  name: string;
  role: string;
}

export const CLIENT_DIRECTORY: DirectoryClient[] = [
  { id: "cl-1", name: "John Doe", residence: "Maple Heights" },
  { id: "cl-2", name: "Elena Martinez", residence: "Willow Creek" },
  { id: "cl-3", name: "Client John D.", residence: "Oak Haven" },
  { id: "cl-4", name: "Robert Chen", residence: "Pine Ridge" },
];

export const STAFF_DIRECTORY: DirectoryStaff[] = [
  { id: "stf-1", name: "Sarah Williams", role: "RN" },
  { id: "stf-2", name: "Marcus Chen", role: "Caregiver" },
  { id: "stf-3", name: "Janet Doe", role: "LPN" },
  { id: "stf-4", name: "Robert Chen", role: "CNA" },
];

export const SHIFT_SELECT_OPTIONS = [
  { value: "Morning Shift · 07:00 - 15:00", label: "Morning Shift · 07:00 - 15:00" },
  { value: "Afternoon Shift · 15:00 - 23:00", label: "Afternoon Shift · 15:00 - 23:00" },
  { value: "Evening Shift · 15:00 - 23:00", label: "Evening Shift · 15:00 - 23:00" },
  { value: "Night Shift · 23:00 - 07:00", label: "Night Shift · 23:00 - 07:00" },
];

export const SHIFT_TRANSITION_OPTIONS = [
  { value: "Morning → Evening Shift", label: "Morning → Evening Shift" },
  { value: "Evening → Night Shift", label: "Evening → Night Shift" },
  { value: "Night → Morning Shift", label: "Night → Morning Shift" },
];

export const MOOD_OPTIONS = [
  { value: "Happy", label: "Happy" },
  { value: "Calm", label: "Calm" },
  { value: "Anxious", label: "Anxious" },
  { value: "Sad", label: "Sad" },
  { value: "Agitated", label: "Agitated" },
];

export const SLEEP_OPTIONS = [
  { value: "Slept well", label: "Slept well" },
  { value: "Restless", label: "Restless" },
  { value: "Woke frequently", label: "Woke frequently" },
  { value: "No sleep recorded", label: "No sleep recorded" },
];

export const HYGIENE_OPTIONS = [
  { value: "Independent", label: "Independent" },
  { value: "Assisted", label: "Assisted" },
  { value: "Full care", label: "Full care" },
];

export const SUBMISSION_STATUS_OPTIONS = [
  { value: "Draft", label: "Draft" },
  { value: "Submitted", label: "Submitted" },
];

export const FOLLOW_UP_PRIORITY_OPTIONS = [
  { value: "Low", label: "Low" },
  { value: "Medium", label: "Medium" },
  { value: "High", label: "High" },
  { value: "Urgent", label: "Urgent" },
];

export const FLAG_CATEGORY_OPTIONS = [
  { value: "Medication", label: "Medication" },
  { value: "Behavior Alert", label: "Behavior Alert" },
  { value: "Care Follow-up", label: "Care Follow-up" },
  { value: "General", label: "General" },
];

export const PRIORITY_NOTES: PriorityNote[] = [
  {
    id: "note-1",
    category: "Medication",
    text: "Client John D. refused evening insulin.",
  },
  {
    id: "note-2",
    category: "Behavior Alert",
    text: "Resident had restless night. Keep calm atmosphere.",
  },
  {
    id: "note-3",
    category: "Care Follow-up",
    text: "Confirm breakfast intake for Willow Creek residents.",
  },
];

export const RESIDENCE_OPTIONS = [
  { value: "all", label: "All Residences" },
  { value: "Maple Heights", label: "Maple Heights" },
  { value: "Willow Creek", label: "Willow Creek" },
  { value: "Oak Haven", label: "Oak Haven" },
  { value: "Pine Ridge", label: "Pine Ridge" },
];

export const SHIFT_OPTIONS = [
  { value: "all", label: "All Shifts" },
  { value: "Morning", label: "Morning" },
  { value: "Afternoon", label: "Afternoon" },
  { value: "Evening", label: "Evening" },
  { value: "Night", label: "Night" },
];

export const STATUS_OPTIONS = [
  { value: "all", label: "Any Status" },
  { value: "Submitted", label: "Submitted" },
  { value: "Draft", label: "Draft" },
  { value: "Flagged", label: "Flagged" },
];

export const DAILY_LOG_ENTRIES: DailyLogEntry[] = [
  {
    id: "log-1",
    residentName: "John Doe",
    residentId: "8821",
    residence: "Maple Heights",
    unit: "Unit 4B",
    submittedAt: "08:10 AM",
    shift: "Morning",
    logType: "Care Note",
    submittedByName: "Sarah Williams",
    submittedByInitials: "SW",
    submittedByColor: "#E3A050",
    status: "Submitted",
  },
  {
    id: "log-2",
    residentName: "Elena Martinez",
    residentId: "9102",
    residence: "Willow Creek",
    unit: "Room 12",
    submittedAt: "11:42 AM",
    shift: "Night",
    logType: "Sleep / Mood",
    submittedByName: "Janet Doe",
    submittedByInitials: "JD",
    submittedByColor: "#E3A050",
    status: "Draft",
  },
  {
    id: "log-3",
    residentName: "Client John D.",
    residentId: "7402",
    residence: "Oak Haven",
    unit: null,
    submittedAt: "10:25 AM",
    shift: "Evening",
    logType: "Medication Follow-up",
    submittedByName: "Sarah Williams",
    submittedByInitials: "SW",
    submittedByColor: "#E3A050",
    status: "Flagged",
  },
  {
    id: "log-4",
    residentName: "Robert Chen",
    residentId: "6518",
    residence: "Pine Ridge",
    unit: null,
    submittedAt: "03:15 PM",
    shift: "Morning",
    logType: "Behavior Alert",
    submittedByName: "Marcus Chen",
    submittedByInitials: "MC",
    submittedByColor: "#5C6B80",
    status: "Submitted",
  },
];
