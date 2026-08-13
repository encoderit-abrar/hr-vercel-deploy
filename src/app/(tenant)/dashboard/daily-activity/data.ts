export interface DailyActivityStats {
  todaysActivities: number;
  activeClients: number;
  staffEntries: number;
  pendingReview: number;
}

export const DAILY_ACTIVITY_STATS: DailyActivityStats = {
  todaysActivities: 124,
  activeClients: 86,
  staffEntries: 42,
  pendingReview: 8,
};

export type ActivityType =
  | "Personal Activity"
  | "Health Observation"
  | "Medication Related"
  | "Care Activity"
  | "Behaviour Update";

export type ActivityStatus = "Completed" | "Reviewed" | "Pending Review";

export interface ActivityAttachment {
  name: string;
  size: string;
}

export interface ActivityTimelineEntry {
  timestamp: string;
  description: string;
}

export interface ActivityEntry {
  id: string;
  activityId: string;
  clientName: string;
  clientResidence: string;
  clientCareLevel: string;
  type: ActivityType;
  description: string;
  notes?: string;
  recordedByName: string;
  recordedByInitials: string;
  recordedByRole: string;
  dateTime: string;
  status: ActivityStatus;
  attachments: ActivityAttachment[];
  timeline: ActivityTimelineEntry[];
  /** Full Add/Edit Activity form snapshot (typed as ActivityFormValues in activityFormSchema.ts) — kept as unknown to avoid a circular import. */
  details?: unknown;
}

export const ACTIVITY_ENTRIES: ActivityEntry[] = [
  {
    id: "act-1",
    activityId: "ACT-2024-0012",
    clientName: "Sarah Williams",
    clientResidence: "Sunrise Home",
    clientCareLevel: "Assisted",
    type: "Personal Activity",
    description:
      "Morning walking session completed successfully. Client was engaged and in good spirits throughout the 20-minute session in the garden.",
    notes: "Client requested to repeat the same route tomorrow. No mobility concerns observed. Hydration offered and accepted.",
    recordedByName: "Nurse Emily",
    recordedByInitials: "E",
    recordedByRole: "Registered Nurse",
    dateTime: "Jun 10, 2024 · 09:30 AM",
    status: "Completed",
    attachments: [{ name: "care-note.pdf", size: "248 KB" }],
    timeline: [
      { timestamp: "09:30 AM", description: "Activity recorded by Sarah Johnson" },
      { timestamp: "09:45 AM", description: "Supporting document attached — care-note.pdf" },
      { timestamp: "10:12 AM", description: "Reviewed and approved by Dr. Adams" },
    ],
  },
  {
    id: "act-2",
    activityId: "ACT-2024-0011",
    clientName: "James Taylor",
    clientResidence: "Meadow View",
    clientCareLevel: "Independent",
    type: "Health Observation",
    description: "Blood pressure checked — within normal range",
    recordedByName: "Dr. Adams",
    recordedByInitials: "A",
    recordedByRole: "Physician",
    dateTime: "Jun 10, 2024 · 09:05 AM",
    status: "Reviewed",
    attachments: [],
    timeline: [{ timestamp: "09:05 AM", description: "Activity recorded by Dr. Adams" }],
  },
  {
    id: "act-3",
    activityId: "ACT-2024-0010",
    clientName: "Alice Johnson",
    clientResidence: "Riverbend House",
    clientCareLevel: "Assisted",
    type: "Medication Related",
    description: "Administered scheduled morning medication",
    recordedByName: "Nurse Ravi",
    recordedByInitials: "R",
    recordedByRole: "Registered Nurse",
    dateTime: "Jun 10, 2024 · 08:40 AM",
    status: "Completed",
    attachments: [],
    timeline: [{ timestamp: "08:40 AM", description: "Activity recorded by Nurse Ravi" }],
  },
  {
    id: "act-4",
    activityId: "ACT-2024-0009",
    clientName: "Michael Brown",
    clientResidence: "Sunrise Home",
    clientCareLevel: "Assisted",
    type: "Care Activity",
    description: "Assisted with personal hygiene and grooming",
    recordedByName: "Carer Lucy",
    recordedByInitials: "L",
    recordedByRole: "Support Worker",
    dateTime: "Jun 10, 2024 · 08:15 AM",
    status: "Pending Review",
    attachments: [],
    timeline: [{ timestamp: "08:15 AM", description: "Activity recorded by Carer Lucy" }],
  },
  {
    id: "act-5",
    activityId: "ACT-2024-0008",
    clientName: "Evelyn Clark",
    clientResidence: "Meadow View",
    clientCareLevel: "Assisted",
    type: "Behaviour Update",
    description: "Displayed mild agitation, settled after reassurance",
    recordedByName: "Nurse Emily",
    recordedByInitials: "E",
    recordedByRole: "Registered Nurse",
    dateTime: "Jun 09, 2024 · 07:50 PM",
    status: "Pending Review",
    attachments: [],
    timeline: [{ timestamp: "07:50 PM", description: "Activity recorded by Nurse Emily" }],
  },
  {
    id: "act-6",
    activityId: "ACT-2024-0007",
    clientName: "Robert Davis",
    clientResidence: "Riverbend House",
    clientCareLevel: "Independent",
    type: "Medication Related",
    description: "Evening medication administered, no adverse reaction",
    recordedByName: "Dr. Adams",
    recordedByInitials: "A",
    recordedByRole: "Physician",
    dateTime: "Jun 09, 2024 · 06:30 PM",
    status: "Completed",
    attachments: [],
    timeline: [{ timestamp: "06:30 PM", description: "Activity recorded by Dr. Adams" }],
  },
];

export const ACTIVITY_CLIENT_FILTER_OPTIONS = [
  { value: "all", label: "All Clients" },
  { value: "Sarah Williams", label: "Sarah Williams" },
  { value: "James Taylor", label: "James Taylor" },
  { value: "Alice Johnson", label: "Alice Johnson" },
  { value: "Michael Brown", label: "Michael Brown" },
  { value: "Evelyn Clark", label: "Evelyn Clark" },
  { value: "Robert Davis", label: "Robert Davis" },
];

export const ACTIVITY_STAFF_FILTER_OPTIONS = [
  { value: "all", label: "All Staff" },
  { value: "Nurse Emily", label: "Nurse Emily" },
  { value: "Dr. Adams", label: "Dr. Adams" },
  { value: "Nurse Ravi", label: "Nurse Ravi" },
  { value: "Carer Lucy", label: "Carer Lucy" },
];

export const ACTIVITY_TYPE_FILTER_OPTIONS = [
  { value: "all", label: "Activity Type" },
  { value: "Personal Activity", label: "Personal Activity" },
  { value: "Health Observation", label: "Health Observation" },
  { value: "Medication Related", label: "Medication Related" },
  { value: "Care Activity", label: "Care Activity" },
  { value: "Behaviour Update", label: "Behaviour Update" },
];

export const ACTIVITY_STATUS_FILTER_OPTIONS = [
  { value: "all", label: "Status" },
  { value: "Completed", label: "Completed" },
  { value: "Reviewed", label: "Reviewed" },
  { value: "Pending Review", label: "Pending Review" },
];
