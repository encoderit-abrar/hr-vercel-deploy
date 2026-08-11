export type MedicationRecordType = "MAR" | "PRN";

export type MedicationStatus =
  | "Administered"
  | "Missed"
  | "Due"
  | "Overdue"
  | "Skipped"
  | "Refused"
  | "Held";

export type ScheduleSlot = "Morning" | "Afternoon" | "Evening" | "Night" | "As Needed";

export interface MedicationEntry {
  id: string;
  recordType: MedicationRecordType;
  residentName: string;
  residentInitials: string;
  residentAvatarColor: string;
  prescriber: string;
  residence: string;
  medication: string;
  medicationDotColor: string;
  dosage: string;
  scheduleSlot: ScheduleSlot;
  scheduleTime: string;
  lastAdministered: string;
  nextDue: string;
  status: MedicationStatus;
  /** Full Record Administration modal snapshot for this entry (typed as RecordAdministrationFormValues in recordAdministrationFormSchema.ts) — kept as unknown here to avoid a circular import. */
  details?: unknown;
}

export interface ResidentDirectoryEntry {
  id: string;
  name: string;
  residence: string;
  room: string;
  prescriber: string;
  initials: string;
  avatarColor: string;
}

export const RESIDENT_DIRECTORY: ResidentDirectoryEntry[] = [
  { id: "res-1", name: "John Doe", residence: "Maple Heights", room: "Room 12", prescriber: "Sarah Williams", initials: "JD", avatarColor: "#5C6B80" },
  { id: "res-2", name: "Elena Martinez", residence: "Willow Creek", room: "Room 4", prescriber: "Aisha Hale", initials: "EM", avatarColor: "#7656D6" },
  { id: "res-3", name: "Arthur Morgan", residence: "Green Valley", room: "Room 8", prescriber: "David Cole", initials: "AM", avatarColor: "#B4805A" },
  { id: "res-4", name: "Robert Chen", residence: "Maple Heights", room: "Room 6", prescriber: "Elena Rodriguez", initials: "RC", avatarColor: "#0E7C7B" },
  { id: "res-5", name: "Olivia Stone", residence: "Willow Creek", room: "Room 2", prescriber: "Sarah Williams", initials: "OS", avatarColor: "#D9483C" },
  { id: "res-6", name: "Nina Larsen", residence: "Green Valley", room: "Room 15", prescriber: "David Cole", initials: "NL", avatarColor: "#3FA66D" },
];

export interface MedicationStaffDirectoryEntry {
  id: string;
  name: string;
  role: string;
  residence: string;
  initials: string;
  avatarColor: string;
}

export const MEDICATION_STAFF_DIRECTORY: MedicationStaffDirectoryEntry[] = [
  { id: "stf-1", name: "Sarah Williams", role: "Registered Nurse", residence: "Maple Heights", initials: "SW", avatarColor: "#5C6B80" },
  { id: "stf-2", name: "Aisha Hale", role: "Head Nurse (RN)", residence: "Willow Creek", initials: "AH", avatarColor: "#0E7C7B" },
  { id: "stf-3", name: "David Cole", role: "LPN", residence: "Green Valley", initials: "DC", avatarColor: "#7656D6" },
];

export interface MedicationStats {
  scheduledToday: number;
  administered: number;
  missedOverdue: number;
  complianceRate: string;
}

export const MEDICATION_STATS: MedicationStats = {
  scheduledToday: 128,
  administered: 112,
  missedOverdue: 9,
  complianceRate: "94%",
};

export interface DueNowItem {
  id: string;
  medication: string;
  residentName: string;
  residence: string;
  time: string;
  dotColor: string;
}

export const DUE_NOW_ITEMS: DueNowItem[] = [
  {
    id: "due-1",
    medication: "Insulin",
    residentName: "Elena Martinez",
    residence: "Willow Creek",
    time: "08:30 AM",
    dotColor: "#E9A23B",
  },
  {
    id: "due-2",
    medication: "Metformin",
    residentName: "John Doe",
    residence: "Maple Heights",
    time: "08:00 PM",
    dotColor: "#3FA66D",
  },
  {
    id: "due-3",
    medication: "Lisinopril",
    residentName: "Arthur Morgan",
    residence: "Green Valley",
    time: "09:00 AM",
    dotColor: "#D64545",
  },
];

export type AlertStatus = "Missed" | "Needs Review" | "Overdue";

export interface AlertItem {
  id: string;
  residentName: string;
  note: string;
  status: AlertStatus;
}

export const MISSED_OVERDUE_ITEMS: AlertItem[] = [
  {
    id: "alert-1",
    residentName: "Arthur Morgan",
    note: "Lisinopril 20 mg — 09:00 AM dose missed",
    status: "Missed",
  },
  {
    id: "alert-2",
    residentName: "Robert Chen",
    note: "PRN confirmation pending review",
    status: "Needs Review",
  },
  {
    id: "alert-3",
    residentName: "Olivia Stone",
    note: "Evening medication overdue by 45 min",
    status: "Overdue",
  },
];

export const RESIDENCE_OPTIONS = [
  { value: "all", label: "All Residences" },
  { value: "Maple Heights", label: "Maple Heights" },
  { value: "Willow Creek", label: "Willow Creek" },
  { value: "Green Valley", label: "Green Valley" },
];

export const RESIDENT_OPTIONS = [
  { value: "all", label: "All Residents" },
  { value: "John Doe", label: "John Doe" },
  { value: "Elena Martinez", label: "Elena Martinez" },
  { value: "Arthur Morgan", label: "Arthur Morgan" },
  { value: "Robert Chen", label: "Robert Chen" },
  { value: "Olivia Stone", label: "Olivia Stone" },
];

export const MEDICATION_TYPE_OPTIONS = [
  { value: "all", label: "Medication Type" },
  { value: "Insulin", label: "Insulin" },
  { value: "Metformin", label: "Metformin" },
  { value: "Lisinopril", label: "Lisinopril" },
  { value: "Ibuprofen", label: "Ibuprofen" },
  { value: "Acetaminophen", label: "Acetaminophen" },
];

export const STATUS_OPTIONS = [
  { value: "all", label: "Status: Any" },
  { value: "Administered", label: "Administered" },
  { value: "Missed", label: "Missed" },
  { value: "Due", label: "Due" },
  { value: "Overdue", label: "Overdue" },
  { value: "Skipped", label: "Skipped" },
  { value: "Refused", label: "Refused" },
  { value: "Held", label: "Held" },
];

export const MAR_ENTRIES: MedicationEntry[] = [
  {
    id: "mar-1",
    recordType: "MAR",
    residentName: "John Doe",
    residentInitials: "JD",
    residentAvatarColor: "#5C6B80",
    prescriber: "Sarah Williams",
    residence: "Maple Heights",
    medication: "Metformin",
    medicationDotColor: "#3FA66D",
    dosage: "500 mg",
    scheduleSlot: "Morning",
    scheduleTime: "08:00 AM",
    lastAdministered: "07:58 AM",
    nextDue: "08:00 PM",
    status: "Administered",
  },
  {
    id: "mar-2",
    recordType: "MAR",
    residentName: "Elena Martinez",
    residentInitials: "EM",
    residentAvatarColor: "#7656D6",
    prescriber: "Aisha Hale",
    residence: "Willow Creek",
    medication: "Insulin",
    medicationDotColor: "#E9A23B",
    dosage: "10 units",
    scheduleSlot: "Morning",
    scheduleTime: "08:30 AM",
    lastAdministered: "—",
    nextDue: "08:30 AM",
    status: "Due",
  },
  {
    id: "mar-3",
    recordType: "MAR",
    residentName: "Arthur Morgan",
    residentInitials: "AM",
    residentAvatarColor: "#B4805A",
    prescriber: "David Cole",
    residence: "Green Valley",
    medication: "Lisinopril",
    medicationDotColor: "#D64545",
    dosage: "20 mg",
    scheduleSlot: "Morning",
    scheduleTime: "09:00 AM",
    lastAdministered: "Yesterday, 09:02 AM",
    nextDue: "09:00 AM",
    status: "Missed",
  },
  {
    id: "mar-4",
    recordType: "MAR",
    residentName: "Robert Chen",
    residentInitials: "RC",
    residentAvatarColor: "#0E7C7B",
    prescriber: "Elena Rodriguez",
    residence: "Maple Heights",
    medication: "Atorvastatin",
    medicationDotColor: "#2A5DA6",
    dosage: "40 mg",
    scheduleSlot: "Evening",
    scheduleTime: "08:00 PM",
    lastAdministered: "Yesterday, 08:05 PM",
    nextDue: "08:00 PM",
    status: "Overdue",
  },
  {
    id: "mar-5",
    recordType: "MAR",
    residentName: "Olivia Stone",
    residentInitials: "OS",
    residentAvatarColor: "#D9483C",
    prescriber: "Sarah Williams",
    residence: "Willow Creek",
    medication: "Levothyroxine",
    medicationDotColor: "#7656D6",
    dosage: "75 mcg",
    scheduleSlot: "Morning",
    scheduleTime: "07:00 AM",
    lastAdministered: "06:58 AM",
    nextDue: "07:00 AM",
    status: "Administered",
  },
  {
    id: "mar-6",
    recordType: "MAR",
    residentName: "Nina Larsen",
    residentInitials: "NL",
    residentAvatarColor: "#3FA66D",
    prescriber: "David Cole",
    residence: "Green Valley",
    medication: "Amlodipine",
    medicationDotColor: "#E9A23B",
    dosage: "5 mg",
    scheduleSlot: "Night",
    scheduleTime: "10:00 PM",
    lastAdministered: "—",
    nextDue: "10:00 PM",
    status: "Skipped",
  },
];

export const PRN_ENTRIES: MedicationEntry[] = [
  {
    id: "prn-1",
    recordType: "PRN",
    residentName: "Robert Chen",
    residentInitials: "RC",
    residentAvatarColor: "#0E7C7B",
    prescriber: "Elena Rodriguez",
    residence: "Maple Heights",
    medication: "Ibuprofen",
    medicationDotColor: "#D64545",
    dosage: "200 mg",
    scheduleSlot: "As Needed",
    scheduleTime: "—",
    lastAdministered: "Today, 02:15 PM",
    nextDue: "—",
    status: "Administered",
  },
  {
    id: "prn-2",
    recordType: "PRN",
    residentName: "Olivia Stone",
    residentInitials: "OS",
    residentAvatarColor: "#D9483C",
    prescriber: "Sarah Williams",
    residence: "Willow Creek",
    medication: "Acetaminophen",
    medicationDotColor: "#2A5DA6",
    dosage: "500 mg",
    scheduleSlot: "As Needed",
    scheduleTime: "—",
    lastAdministered: "—",
    nextDue: "—",
    status: "Due",
  },
  {
    id: "prn-3",
    recordType: "PRN",
    residentName: "Arthur Morgan",
    residentInitials: "AM",
    residentAvatarColor: "#B4805A",
    prescriber: "David Cole",
    residence: "Green Valley",
    medication: "Lorazepam",
    medicationDotColor: "#7656D6",
    dosage: "0.5 mg",
    scheduleSlot: "As Needed",
    scheduleTime: "—",
    lastAdministered: "Yesterday, 11:40 PM",
    nextDue: "—",
    status: "Refused",
  },
];
