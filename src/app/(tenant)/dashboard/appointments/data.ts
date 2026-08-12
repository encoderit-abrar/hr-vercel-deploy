export interface AppointmentStats {
  pendingRequests: number;
  approvedToday: number;
  approvedTodayTrend: string;
  rescheduleRequests: number;
  upcomingFamilyVisits: number;
  cancelledOrRejected: number;
  assignedStaff: number;
  assignedTransport: number;
}

export const APPOINTMENT_STATS: AppointmentStats = {
  pendingRequests: 12,
  approvedToday: 7,
  approvedTodayTrend: "+2 vs yesterday",
  rescheduleRequests: 4,
  upcomingFamilyVisits: 18,
  cancelledOrRejected: 5,
  assignedStaff: 14,
  assignedTransport: 9,
};

export type AppointmentTabId = "all" | "family" | "pending" | "calendar" | "completed";

export interface AppointmentTab {
  id: AppointmentTabId;
  label: string;
  badge?: number;
}

export const APPOINTMENT_TABS: AppointmentTab[] = [
  { id: "all", label: "All Appointments" },
  { id: "family", label: "Family Requests" },
  { id: "pending", label: "Pending Approvals", badge: 12 },
  { id: "calendar", label: "Calendar View" },
  { id: "completed", label: "Completed / Cancelled" },
];

export type RequestType = "Appointment" | "Family Visit";

export type RequestStatus =
  | "Pending"
  | "Reschedule Requested"
  | "Approved"
  | "Rejected"
  | "Completed"
  | "Cancelled";

export interface FamilyRequestEntry {
  id: string;
  requestId: string;
  client: string;
  requestedBy: string;
  relationship: string;
  requestType: RequestType;
  requestedDate: string;
  time: string;
  residence: string;
  purpose: string;
  status: RequestStatus;
  reviewedBy: string | null;
  /** Optionally assigned staff or transport provider — set when the appointment was created via the Create Appointment modal. */
  assignedStaff?: string | null;
  /** Full Create Appointment form snapshot (typed as AppointmentFormValues in appointmentFormSchema.ts) — kept as unknown to avoid a circular import. */
  details?: unknown;
}

export const FAMILY_REQUESTS: FamilyRequestEntry[] = [
  {
    id: "fr-1",
    requestId: "REQ-2024-0513",
    client: "Alice Johnson",
    requestedBy: "Robert Johnson",
    relationship: "Son",
    requestType: "Appointment",
    requestedDate: "May 15, 2024",
    time: "10:30 AM",
    residence: "Meadow View",
    purpose: "Dentist Appt",
    status: "Pending",
    reviewedBy: null,
  },
  {
    id: "fr-2",
    requestId: "REQ-2024-0514",
    client: "Michael Brown",
    requestedBy: "Jessica Brown",
    relationship: "Wife",
    requestType: "Family Visit",
    requestedDate: "May 16, 2024",
    time: "4:00 PM",
    residence: "Riverbend House",
    purpose: "Weekend Visit",
    status: "Reschedule Requested",
    reviewedBy: null,
  },
  {
    id: "fr-3",
    requestId: "REQ-2024-0515",
    client: "Sarah Williams",
    requestedBy: "David Williams",
    relationship: "Husband",
    requestType: "Appointment",
    requestedDate: "May 17, 2024",
    time: "9:00 AM",
    residence: "Meadow View",
    purpose: "Therapy Session",
    status: "Pending",
    reviewedBy: null,
  },
  {
    id: "fr-4",
    requestId: "REQ-2024-0516",
    client: "James Taylor",
    requestedBy: "Linda Taylor",
    relationship: "Mother",
    requestType: "Family Visit",
    requestedDate: "May 18, 2024",
    time: "1:00 PM",
    residence: "Riverbend House",
    purpose: "Family Lunch",
    status: "Pending",
    reviewedBy: null,
  },
  {
    id: "fr-5",
    requestId: "REQ-2024-0517",
    client: "Evelyn Clark",
    requestedBy: "Mark Clark",
    relationship: "Brother",
    requestType: "Appointment",
    requestedDate: "May 19, 2024",
    time: "11:00 AM",
    residence: "Meadow View",
    purpose: "Doctor Follow-up",
    status: "Approved",
    reviewedBy: "Sarah M.",
  },
  {
    id: "fr-6",
    requestId: "REQ-2024-0518",
    client: "William Davis",
    requestedBy: "Patricia Davis",
    relationship: "Sister",
    requestType: "Family Visit",
    requestedDate: "May 20, 2024",
    time: "3:30 PM",
    residence: "Riverbend House",
    purpose: "Holiday Visit",
    status: "Rejected",
    reviewedBy: null,
  },
  {
    id: "fr-7",
    requestId: "REQ-2024-0519",
    client: "Grace Miller",
    requestedBy: "Kevin Miller",
    relationship: "Son",
    requestType: "Appointment",
    requestedDate: "May 21, 2024",
    time: "9:30 AM",
    residence: "Meadow View",
    purpose: "Specialist Appt",
    status: "Completed",
    reviewedBy: "Tom R.",
  },
];

export const REQUEST_TYPE_FILTER_OPTIONS = [
  { value: "all", label: "All Types" },
  { value: "Appointment", label: "Appointment" },
  { value: "Family Visit", label: "Family Visit" },
];

export const REQUEST_STATUS_FILTER_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: "Pending", label: "Pending" },
  { value: "Reschedule Requested", label: "Reschedule Requested" },
  { value: "Approved", label: "Approved" },
  { value: "Rejected", label: "Rejected" },
  { value: "Completed", label: "Completed" },
  { value: "Cancelled", label: "Cancelled" },
];

export const REQUEST_RESIDENCE_FILTER_OPTIONS = [
  { value: "all", label: "All Residences" },
  { value: "Meadow View", label: "Meadow View" },
  { value: "Riverbend House", label: "Riverbend House" },
  { value: "Sunrise House", label: "Sunrise House" },
];

export const APPOINTMENT_TYPE_OPTIONS = [
  { value: "Medical Appointment", label: "Medical Appointment" },
  { value: "Therapy Session", label: "Therapy Session" },
  { value: "Family Visit", label: "Family Visit" },
  { value: "Social Outing", label: "Social Outing" },
  { value: "Specialist Appointment", label: "Specialist Appointment" },
  { value: "Other", label: "Other" },
];

export const APPOINTMENT_RESIDENCE_OPTIONS = [
  { value: "Meadow View", label: "Meadow View" },
  { value: "Riverbend House", label: "Riverbend House" },
  { value: "Sunrise House", label: "Sunrise House" },
];

/** Local to this module, mirroring how other modules keep their own picker option lists rather than cross-importing another module's mock data. Swap for a real client directory later. */
export interface AppointmentClientOption {
  id: string;
  name: string;
  code: string;
  residence: string;
}

export const APPOINTMENT_CLIENT_OPTIONS: AppointmentClientOption[] = [
  { id: "cli-1", name: "Dorothy Mercer", code: "CLT-1187", residence: "Sunrise House" },
  { id: "cli-2", name: "Alice Johnson", code: "CLT-1042", residence: "Meadow View" },
  { id: "cli-3", name: "Michael Brown", code: "CLT-1093", residence: "Riverbend House" },
  { id: "cli-4", name: "Sarah Williams", code: "CLT-1108", residence: "Meadow View" },
  { id: "cli-5", name: "James Taylor", code: "CLT-1156", residence: "Riverbend House" },
  { id: "cli-6", name: "Evelyn Clark", code: "CLT-1177", residence: "Meadow View" },
];

export interface AppointmentStaffOption {
  id: string;
  name: string;
  role: string;
}

export const APPOINTMENT_STAFF_OPTIONS: AppointmentStaffOption[] = [
  { id: "stf-1", name: "Marcus Lee", role: "Support Worker" },
  { id: "stf-2", name: "Sarah Johnson", role: "Care Coordinator" },
  { id: "stf-3", name: "James Wilson", role: "Transport Driver" },
  { id: "stf-4", name: "Robert Miller", role: "Support Worker" },
];

export const APPOINTMENT_TIME_SLOT_OPTIONS = [
  "8:00 AM",
  "8:30 AM",
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
].map((time) => ({ value: time, label: time }));

export const APPOINTMENT_STATUS_OPTIONS: {
  value: "Pending" | "Approved" | "Cancelled";
  label: string;
  description: string;
}[] = [
  { value: "Pending", label: "Pending", description: "Awaiting manager approval" },
  { value: "Approved", label: "Approved", description: "Confirmed and ready to go" },
  { value: "Cancelled", label: "Cancelled", description: "This appointment will not proceed" },
];

export type RecentLogTag = "Medication" | "Activity" | "Behavior" | "General";

export interface RecentLogEntry {
  id: string;
  tag: RecentLogTag;
  timestamp: string;
  title: string;
  detail: string;
}

/** Keyed by AppointmentClientOption.id — mock recent daily-log entries shown as read-only context in the Create Appointment modal, mirroring daily-logs/data.ts's DailyLogEntry shape (tag, timestamp, short note) without cross-importing that module. */
export const CLIENT_LOG_CONTEXT: Record<string, RecentLogEntry[]> = {
  "cli-1": [
    {
      id: "log-1a",
      tag: "Medication",
      timestamp: "Yesterday, 6:15 PM",
      title: "Evening medication administered",
      detail: "All evening medications given on schedule, no adverse reaction observed.",
    },
    {
      id: "log-1b",
      tag: "Activity",
      timestamp: "2 days ago, 2:30 PM",
      title: "Community outing — garden center",
      detail: "Participated well, in good spirits throughout the visit.",
    },
  ],
  "cli-2": [
    {
      id: "log-2a",
      tag: "General",
      timestamp: "Yesterday, 8:00 AM",
      title: "Morning check-in",
      detail: "Slept well overnight, appetite normal at breakfast.",
    },
    {
      id: "log-2b",
      tag: "Behavior",
      timestamp: "3 days ago, 4:45 PM",
      title: "Mild agitation before dinner",
      detail: "Settled after a short walk and a quiet activity.",
    },
  ],
  "cli-3": [
    {
      id: "log-3a",
      tag: "Medication",
      timestamp: "Today, 7:30 AM",
      title: "Morning medication administered",
      detail: "No issues reported, vitals within normal range.",
    },
    {
      id: "log-3b",
      tag: "General",
      timestamp: "Yesterday, 5:00 PM",
      title: "Evening wellness check",
      detail: "Resting comfortably, no concerns noted by staff.",
    },
  ],
  "cli-4": [
    {
      id: "log-4a",
      tag: "Activity",
      timestamp: "Today, 10:00 AM",
      title: "Physiotherapy session",
      detail: "Completed full session, mobility improving steadily.",
    },
    {
      id: "log-4b",
      tag: "General",
      timestamp: "2 days ago, 9:00 AM",
      title: "Morning check-in",
      detail: "In good spirits, looking forward to the weekend visit.",
    },
  ],
  "cli-5": [
    {
      id: "log-5a",
      tag: "Behavior",
      timestamp: "Yesterday, 3:15 PM",
      title: "Positive engagement in group activity",
      detail: "Actively participated in the afternoon social session.",
    },
    {
      id: "log-5b",
      tag: "Medication",
      timestamp: "2 days ago, 8:00 PM",
      title: "Evening medication administered",
      detail: "Given on schedule, no side effects reported.",
    },
  ],
  "cli-6": [
    {
      id: "log-6a",
      tag: "General",
      timestamp: "Today, 8:30 AM",
      title: "Morning check-in",
      detail: "Alert and cheerful, ate a full breakfast.",
    },
    {
      id: "log-6b",
      tag: "Activity",
      timestamp: "3 days ago, 1:00 PM",
      title: "Art therapy session",
      detail: "Enjoyed the session, requested to continue next week.",
    },
  ],
};
