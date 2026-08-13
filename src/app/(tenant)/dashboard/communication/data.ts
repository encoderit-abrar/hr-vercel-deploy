export type ConversationType = "Direct" | "Group" | "Family";
export type ConversationPriority = "Low" | "Medium" | "High";
export type MessageCategoryTag = "Incident related" | "Medication related";
export type LogType = "Message" | "Email" | "Alert" | "Call";
export type LogStatus = "Read" | "Delivered" | "Pending";

export interface ConversationParticipant {
  id: string;
  name: string;
  role: string;
  isAdminMonitoring?: boolean;
}

export interface SharedFile {
  id: string;
  name: string;
  size: string;
  date: string;
}

export interface ConversationMessage {
  id: string;
  senderName: string;
  senderInitials: string;
  isAdmin?: boolean;
  timestamp: string;
  content: string;
  categoryTag?: MessageCategoryTag;
  attachment?: { name: string; meta: string };
}

export interface Conversation {
  id: string;
  type: ConversationType;
  name: string;
  subtitle: string;
  avatarInitials: string;
  lastMessagePreview: string;
  lastMessageAt: string;
  unreadCount: number;
  residence: string;
  careTeam: string;
  priority: ConversationPriority;
  participants: ConversationParticipant[];
  sharedFiles: SharedFile[];
  auditId: string;
  messages: ConversationMessage[];
}

export interface CommunicationLogEntry {
  id: string;
  dateTime: string;
  sender: string;
  recipient: string;
  type: LogType;
  contentPreview: string;
  priority: ConversationPriority;
  status: LogStatus;
  residence: string;
}

export const CONVERSATIONS: Conversation[] = [
  {
    id: "conv-1",
    type: "Direct",
    name: "Sarah Whitfield",
    subtitle: "Registered Nurse · Maple House · Active now",
    avatarInitials: "SW",
    lastMessagePreview: "Perfect. Please make sure the MAR chart reflects the extra obs for the next 24 hours.",
    lastMessageAt: "9:42 AM",
    unreadCount: 2,
    residence: "Maple House",
    careTeam: "Nursing",
    priority: "High",
    participants: [
      { id: "p-1", name: "Sarah Whitfield", role: "Registered Nurse" },
      { id: "p-2", name: "Aisha Johnson", role: "Administrator", isAdminMonitoring: true },
    ],
    sharedFiles: [{ id: "f-1", name: "Observation-Notes-R204.pdf", size: "240 KB", date: "Today" }],
    auditId: "CL-20418",
    messages: [
      {
        id: "m-1",
        senderName: "Sarah Whitfield",
        senderInitials: "SW",
        timestamp: "9:05 AM",
        content: "Hi Aisha — quick heads up, Mrs. Delgado in Room 204 had a minor fall this morning. No injury, but I've logged it as a precaution.",
        categoryTag: "Incident related",
      },
      {
        id: "m-2",
        senderName: "Aisha Johnson",
        senderInitials: "AJ",
        isAdmin: true,
        timestamp: "9:10 AM",
        content: "Thanks Sarah. Has the duty nurse been informed and is the incident report started?",
      },
      {
        id: "m-3",
        senderName: "Sarah Whitfield",
        senderInitials: "SW",
        timestamp: "9:20 AM",
        content: "Yes, Priya is reviewing it now. I've attached the observation notes.",
        attachment: { name: "Observation-Notes-R204.pdf", meta: "PDF · 240 KB" },
      },
      {
        id: "m-4",
        senderName: "Aisha Johnson",
        senderInitials: "AJ",
        isAdmin: true,
        timestamp: "9:31 AM",
        content: "Perfect. Please make sure the MAR chart reflects the extra obs for the next 24 hours.",
        categoryTag: "Medication related",
      },
    ],
  },
  {
    id: "conv-2",
    type: "Group",
    name: "Maple House Care Team",
    subtitle: "Care Team · 24 members",
    avatarInitials: "MH",
    lastMessagePreview: "Priya: Evening shift started, all settled.",
    lastMessageAt: "8:47 AM",
    unreadCount: 5,
    residence: "Maple House",
    careTeam: "Care Team",
    priority: "Medium",
    participants: [
      { id: "p-3", name: "Priya Nair", role: "Duty Nurse" },
      { id: "p-4", name: "Sarah Whitfield", role: "Registered Nurse" },
      { id: "p-2", name: "Aisha Johnson", role: "Administrator", isAdminMonitoring: true },
    ],
    sharedFiles: [],
    auditId: "CL-20401",
    messages: [
      { id: "m-5", senderName: "Priya Nair", senderInitials: "PN", timestamp: "8:47 AM", content: "Evening shift started, all settled." },
    ],
  },
  {
    id: "conv-3",
    type: "Group",
    name: "Cedar Court Evening Shift",
    subtitle: "Evening Shift · 18 members",
    avatarInitials: "CC",
    lastMessagePreview: "Michael: Morning shift handover completed.",
    lastMessageAt: "9:36 AM",
    unreadCount: 0,
    residence: "Cedar Court",
    careTeam: "Evening Shift",
    priority: "Low",
    participants: [
      { id: "p-5", name: "Michael Osei", role: "Facilities Lead" },
      { id: "p-2", name: "Aisha Johnson", role: "Administrator", isAdminMonitoring: true },
    ],
    sharedFiles: [],
    auditId: "CL-20390",
    messages: [
      { id: "m-6", senderName: "Michael Osei", senderInitials: "MO", timestamp: "9:36 AM", content: "Morning shift handover completed." },
      { id: "m-7", senderName: "Michael Osei", senderInitials: "MO", timestamp: "9:39 AM", content: "Fire door on Level 2 has been repaired." },
    ],
  },
  {
    id: "conv-4",
    type: "Group",
    name: "Oak Villa Care Team",
    subtitle: "Care Team · 15 members",
    avatarInitials: "OV",
    lastMessagePreview: "Rota for next week is published.",
    lastMessageAt: "Yesterday",
    unreadCount: 0,
    residence: "Oak Villa",
    careTeam: "Care Team",
    priority: "Low",
    participants: [
      { id: "p-6", name: "Emma Davis", role: "Duty Nurse" },
      { id: "p-2", name: "Aisha Johnson", role: "Administrator", isAdminMonitoring: true },
    ],
    sharedFiles: [],
    auditId: "CL-20355",
    messages: [
      { id: "m-8", senderName: "Emma Davis", senderInitials: "ED", timestamp: "Yesterday", content: "Rota for next week is published." },
    ],
  },
  {
    id: "conv-5",
    type: "Family",
    name: "Guardian of Arthur Benson",
    subtitle: "Guardian of Arthur Benson",
    avatarInitials: "GB",
    lastMessagePreview: "Can you provide today's care update?",
    lastMessageAt: "9:34 AM",
    unreadCount: 3,
    residence: "Maple House",
    careTeam: "Family Liaison",
    priority: "Medium",
    participants: [
      { id: "p-7", name: "Daniel Okoro", role: "Guardian" },
      { id: "p-2", name: "Aisha Johnson", role: "Administrator", isAdminMonitoring: true },
    ],
    sharedFiles: [],
    auditId: "CL-20377",
    messages: [
      { id: "m-9", senderName: "Daniel Okoro", senderInitials: "DO", timestamp: "9:34 AM", content: "Can you provide today's care update?" },
      { id: "m-10", senderName: "Daniel Okoro", senderInitials: "DO", timestamp: "9:34 AM", content: "Can you review the fall incident notes?" },
    ],
  },
  {
    id: "conv-6",
    type: "Direct",
    name: "Daniel Okoro",
    subtitle: "Facilities Lead · Cedar Court",
    avatarInitials: "DO",
    lastMessagePreview: "Confirmed — I'll update the MAR chart before handover.",
    lastMessageAt: "9:42 AM",
    unreadCount: 0,
    residence: "Cedar Court",
    careTeam: "Facilities",
    priority: "Low",
    participants: [
      { id: "p-8", name: "Daniel Okoro", role: "Facilities Lead" },
      { id: "p-2", name: "Aisha Johnson", role: "Administrator", isAdminMonitoring: true },
    ],
    sharedFiles: [],
    auditId: "CL-20366",
    messages: [
      { id: "m-11", senderName: "Daniel Okoro", senderInitials: "DO", timestamp: "9:42 AM", content: "Confirmed — I'll update the MAR chart before handover." },
    ],
  },
];

export const COMMUNICATION_LOGS: CommunicationLogEntry[] = [
  {
    id: "log-1",
    dateTime: "Jul 18, 2026 · 09:42 AM",
    sender: "Sarah Whitfield",
    recipient: "Aisha Rahman",
    type: "Message",
    contentPreview: "Confirmed — I'll update the MAR chart before handover.",
    priority: "High",
    status: "Read",
    residence: "Maple House",
  },
  {
    id: "log-2",
    dateTime: "Jul 18, 2026 · 08:15 AM",
    sender: "System",
    recipient: "Cedar Court Team",
    type: "Alert",
    contentPreview: "Missed medication round flagged for evening dose.",
    priority: "High",
    status: "Delivered",
    residence: "Cedar Court",
  },
  {
    id: "log-3",
    dateTime: "Jul 17, 2026 · 06:30 PM",
    sender: "Priya Nair",
    recipient: "Dr. Robert Tan",
    type: "Email",
    contentPreview: "Fall incident summary — Room 204 for GP review.",
    priority: "Medium",
    status: "Read",
    residence: "Maple House",
  },
  {
    id: "log-4",
    dateTime: "Jul 17, 2026 · 02:12 PM",
    sender: "Marcus Bell",
    recipient: "Facilities",
    type: "Message",
    contentPreview: "Fridge B reading 9°C, please advise on transfer.",
    priority: "Medium",
    status: "Pending",
    residence: "Oak Villa",
  },
  {
    id: "log-5",
    dateTime: "Jul 16, 2026 · 11:05 AM",
    sender: "Lucia Costa",
    recipient: "All Staff",
    type: "Message",
    contentPreview: "Next week rota published — please review assignments.",
    priority: "Low",
    status: "Delivered",
    residence: "Oak Villa",
  },
  {
    id: "log-6",
    dateTime: "Jul 16, 2026 · 07:48 PM",
    sender: "Reception",
    recipient: "Daniel Okoro",
    type: "Call",
    contentPreview: "Missed call — fire door contractor callback.",
    priority: "Low",
    status: "Pending",
    residence: "Cedar Court",
  },
];

export const COMMUNICATION_VELOCITY = [
  { label: "Mon", value: 42 },
  { label: "Tue", value: 58 },
  { label: "Wed", value: 51 },
  { label: "Thu", value: 73 },
  { label: "Fri", value: 64 },
  { label: "Sat", value: 29 },
  { label: "Sun", value: 22 },
];

export const AUDIT_STATUS_SUMMARY =
  "1,284 records logged this period with full sender, recipient and delivery metadata. No gaps detected in the audit trail. Last integrity check passed on Jul 18, 2026 at 06:00.";

export const CURRENT_ADMIN_NAME = "Aisha Johnson";
