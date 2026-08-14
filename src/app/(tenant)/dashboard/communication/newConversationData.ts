import { CURRENT_ADMIN_NAME, type Conversation, type ConversationType } from "./data";

export interface StaffDirectoryEntry {
  id: string;
  name: string;
  role: string;
  residence: string;
}

export interface FamilyDirectoryEntry {
  id: string;
  name: string;
  relation: string;
  residentName: string;
  residence: string;
}

export const NEW_CHAT_STAFF_DIRECTORY: StaffDirectoryEntry[] = [
  { id: "ncs-1", name: "Sarah Whitfield", role: "Registered Nurse", residence: "Maple House" },
  { id: "ncs-2", name: "Priya Nair", role: "Duty Nurse", residence: "Maple House" },
  { id: "ncs-3", name: "Michael Osei", role: "Facilities Lead", residence: "Cedar Court" },
  { id: "ncs-4", name: "Emma Davis", role: "Duty Nurse", residence: "Oak Villa" },
  { id: "ncs-5", name: "Daniel Okoro", role: "Facilities Lead", residence: "Cedar Court" },
  { id: "ncs-6", name: "Marcus Bell", role: "Support Worker", residence: "Oak Villa" },
  { id: "ncs-7", name: "Lucia Costa", role: "Rota Coordinator", residence: "Maple House" },
  { id: "ncs-8", name: "Grace Ahn", role: "Compliance Lead", residence: "Cedar Court" },
];

export const NEW_CHAT_FAMILY_DIRECTORY: FamilyDirectoryEntry[] = [
  { id: "ncf-1", name: "Daniel Okoro", relation: "Guardian", residentName: "Arthur Benson", residence: "Maple House" },
  { id: "ncf-2", name: "Helen Ruiz", relation: "Daughter", residentName: "Rosa Ruiz", residence: "Cedar Court" },
  { id: "ncf-3", name: "James Whitfield", relation: "Son", residentName: "Edna Whitfield", residence: "Oak Villa" },
  { id: "ncf-4", name: "Priya Malik", relation: "Power of Attorney", residentName: "Vikram Malik", residence: "Maple House" },
];

export const RESIDENCE_OPTIONS: { value: string; label: string }[] = [
  { value: "Maple House", label: "Maple House" },
  { value: "Cedar Court", label: "Cedar Court" },
  { value: "Oak Villa", label: "Oak Villa" },
];

export interface NewConversationInput {
  type: ConversationType;
  staffIds: string[];
  familyId: string;
  groupName: string;
  residence: string;
  firstMessage: string;
}

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

let nextConversationSeq = 100;

export function buildConversation(input: NewConversationInput): Conversation | null {
  const now = "Just now";
  const messages = input.firstMessage.trim()
    ? [
        {
          id: `m-${Date.now()}`,
          senderName: CURRENT_ADMIN_NAME,
          senderInitials: "AJ",
          isAdmin: true,
          timestamp: now,
          content: input.firstMessage.trim(),
        },
      ]
    : [];

  nextConversationSeq += 1;
  const auditId = `CL-2${nextConversationSeq}`;
  const base = {
    id: `conv-${Date.now()}`,
    unreadCount: 0,
    priority: "Low" as const,
    sharedFiles: [],
    auditId,
    lastMessagePreview: input.firstMessage.trim() || "No messages yet",
    lastMessageAt: now,
    messages,
  };

  if (input.type === "Direct") {
    const staff = NEW_CHAT_STAFF_DIRECTORY.find((s) => s.id === input.staffIds[0]);
    if (!staff) return null;
    return {
      ...base,
      type: "Direct",
      name: staff.name,
      subtitle: `${staff.role} · ${staff.residence}`,
      avatarInitials: initialsOf(staff.name),
      residence: staff.residence,
      careTeam: staff.role,
      participants: [
        { id: staff.id, name: staff.name, role: staff.role },
        { id: "admin", name: CURRENT_ADMIN_NAME, role: "Administrator", isAdminMonitoring: true },
      ],
    };
  }

  if (input.type === "Family") {
    const family = NEW_CHAT_FAMILY_DIRECTORY.find((f) => f.id === input.familyId);
    if (!family) return null;
    return {
      ...base,
      type: "Family",
      name: `${family.relation} of ${family.residentName}`,
      subtitle: `${family.relation} of ${family.residentName}`,
      avatarInitials: initialsOf(family.name),
      residence: family.residence,
      careTeam: "Family Liaison",
      participants: [
        { id: family.id, name: family.name, role: family.relation },
        { id: "admin", name: CURRENT_ADMIN_NAME, role: "Administrator", isAdminMonitoring: true },
      ],
    };
  }

  // Group
  const staff = NEW_CHAT_STAFF_DIRECTORY.filter((s) => input.staffIds.includes(s.id));
  if (staff.length === 0 || !input.groupName.trim()) return null;
  return {
    ...base,
    type: "Group",
    name: input.groupName.trim(),
    subtitle: `Care Team · ${staff.length + 1} members`,
    avatarInitials: initialsOf(input.groupName.trim()),
    residence: input.residence || staff[0].residence,
    careTeam: "Care Team",
    participants: [
      ...staff.map((s) => ({ id: s.id, name: s.name, role: s.role })),
      { id: "admin", name: CURRENT_ADMIN_NAME, role: "Administrator", isAdminMonitoring: true },
    ],
  };
}
