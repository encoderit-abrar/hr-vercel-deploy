import { z } from "zod";

import type {
  ClientCareLevel,
  ClientDirectoryRow,
  ClientDirectoryStatus,
} from "./data";

export const GENDER_OPTIONS = [
  { value: "Female", label: "Female" },
  { value: "Male", label: "Male" },
  { value: "Non-binary", label: "Non-binary" },
  { value: "Prefer not to say", label: "Prefer not to say" },
];

export const CARE_LEVEL_OPTIONS = [
  { value: "Low", label: "Low" },
  { value: "Medium", label: "Medium" },
  { value: "High", label: "High" },
];

export const CLIENT_STATUS_OPTIONS = [
  { value: "Active", label: "Active" },
  { value: "Pending", label: "Pending" },
  { value: "Inactive", label: "Inactive" },
];

export const RESIDENCE_OPTIONS = [
  { value: "Oak Haven", label: "Oak Haven" },
  { value: "Pine Crest", label: "Pine Crest" },
];

export const FUNDING_SOURCE_OPTIONS = [
  { value: "Private Pay", label: "Private Pay" },
  { value: "Medicaid", label: "Medicaid" },
  { value: "Medicare", label: "Medicare" },
  { value: "Insurance", label: "Insurance" },
  { value: "Other", label: "Other" },
];

export const RELATIONSHIP_OPTIONS = [
  { value: "Parent", label: "Parent" },
  { value: "Child", label: "Child" },
  { value: "Spouse", label: "Spouse" },
  { value: "Sibling", label: "Sibling" },
  { value: "Legal Guardian", label: "Legal Guardian" },
  { value: "Other", label: "Other" },
];

export const VISIBLE_UPDATES_OPTIONS = [
  { value: "Appointments", label: "Appointments" },
  { value: "Approved Updates", label: "Approved Updates" },
  { value: "Documents", label: "Documents" },
  { value: "Messages", label: "Messages" },
];

export const PORTAL_VISIBILITY_GROUPS = [
  {
    id: "dailyCare",
    label: "Daily Care & Activity",
    items: [
      {
        key: "dailyLogs" as const,
        title: "Daily Logs",
        description:
          "Allow family members to view daily care notes, observations, and routine updates.",
      },
      {
        key: "activitiesProgress" as const,
        title: "Activities & Progress",
        description: "Share completed activities, engagement updates, and progress tracking.",
      },
      {
        key: "shiftUpdates" as const,
        title: "Shift Updates",
        description: "Allow visibility of important care team updates and handover summaries.",
      },
    ],
  },
  {
    id: "health",
    label: "Health Information",
    items: [
      {
        key: "medicalConditions" as const,
        title: "Medical Conditions",
        description: "Allow family members to view approved medical conditions and health information.",
      },
      {
        key: "medicationInfo" as const,
        title: "Medication Information",
        description: "Share current medication information and medication updates.",
        note: "Medication administration details are only visible based on organization policy.",
      },
      {
        key: "carePlan" as const,
        title: "Care Plan",
        description: "Allow access to approved care goals, plans, and outcomes.",
      },
    ],
  },
  {
    id: "careTeam",
    label: "Care Team Information",
    items: [
      {
        key: "assignedStaff" as const,
        title: "Assigned Staff",
        description: "Show assigned care staff members responsible for the client.",
      },
      {
        key: "staffMessages" as const,
        title: "Staff Messages",
        description: "Allow communication between family members and authorized staff.",
      },
    ],
  },
  {
    id: "appointmentsDocs",
    label: "Appointments & Documents",
    items: [
      {
        key: "appointments" as const,
        title: "Appointments",
        description: "Show upcoming and completed appointments.",
      },
      {
        key: "documents" as const,
        title: "Documents",
        description: "Allow access to approved client documents and files.",
      },
      {
        key: "incidentUpdates" as const,
        title: "Incident Updates",
        description: "Share approved incident summaries and important notifications.",
      },
    ],
  },
];

export type PortalVisibilityKey =
  (typeof PORTAL_VISIBILITY_GROUPS)[number]["items"][number]["key"];

const portalVisibilitySchema = z.object({
  dailyLogs: z.boolean(),
  activitiesProgress: z.boolean(),
  shiftUpdates: z.boolean(),
  medicalConditions: z.boolean(),
  medicationInfo: z.boolean(),
  carePlan: z.boolean(),
  assignedStaff: z.boolean(),
  staffMessages: z.boolean(),
  appointments: z.boolean(),
  documents: z.boolean(),
  incidentUpdates: z.boolean(),
});

export const clientFormSchema = z.object({
  // Step 1 — Basic Information
  photo: z.custom<File[]>().optional(),
  fullName: z.string().min(1, "Full name is required"),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.string().optional(),
  careLevel: z.string().min(1, "Select a care level"),
  status: z.string().min(1, "Select a status"),

  // Step 2 — Residence Assignment
  currentResidence: z.string().min(1, "Select a residence"),
  admissionDate: z.string().min(1, "Admission date is required"),
  roomNumber: z.string().optional(),
  fundingSource: z.string().optional(),
  assignmentNotes: z.string().optional(),
  setAsCurrentResidence: z.boolean(),

  // Step 3 — Family / Guardian
  guardianName: z.string().optional(),
  relationship: z.string().optional(),
  guardianPhone: z.string().optional(),
  guardianEmail: z.string().email("Enter a valid email").or(z.literal("")).optional(),
  emergencyContact: z.boolean(),
  familyPortalAccess: z.boolean(),
  portalVisibility: portalVisibilitySchema,
  receiveNotifications: z.boolean(),
  emergencyAlerts: z.boolean(),
  visibleUpdates: z.array(z.string()),
  contactNotes: z.string().optional(),

  // Step 4 — Medical Information
  allergies: z.array(z.string()),
  diagnoses: z.array(z.string()),
  currentMedications: z.array(z.string()),
  doctorName: z.string().optional(),
  pharmacyName: z.string().optional(),
  behavioralTriggers: z.string().optional(),
  safetyPlanNotes: z.string().optional(),

  // Step 5 — Care Planning
  servicePlan: z.string().optional(),
  carePlanDocument: z.custom<File[]>().optional(),
  goals: z.array(z.string()),
  outcomes: z.array(z.string()),
  progressNotes: z.string().optional(),
});

export type ClientFormValues = z.infer<typeof clientFormSchema>;

export function createEmptyClientFormValues(): ClientFormValues {
  return {
    photo: [],
    fullName: "",
    dob: "",
    gender: "",
    careLevel: "Low",
    status: "Active",

    currentResidence: "Oak Haven",
    admissionDate: "",
    roomNumber: "",
    fundingSource: "",
    assignmentNotes: "",
    setAsCurrentResidence: true,

    guardianName: "",
    relationship: "",
    guardianPhone: "",
    guardianEmail: "",
    emergencyContact: true,
    familyPortalAccess: false,
    portalVisibility: {
      dailyLogs: true,
      activitiesProgress: true,
      shiftUpdates: false,
      medicalConditions: true,
      medicationInfo: false,
      carePlan: true,
      assignedStaff: true,
      staffMessages: false,
      appointments: true,
      documents: true,
      incidentUpdates: false,
    },
    receiveNotifications: true,
    emergencyAlerts: true,
    visibleUpdates: [],
    contactNotes: "",

    allergies: [],
    diagnoses: [],
    currentMedications: [],
    doctorName: "",
    pharmacyName: "",
    behavioralTriggers: "",
    safetyPlanNotes: "",

    servicePlan: "",
    carePlanDocument: [],
    goals: [],
    outcomes: [],
    progressNotes: "",
  };
}

const CARE_LEVEL_TO_TIER: Record<string, ClientCareLevel> = {
  Low: "Level 1",
  Medium: "Level 2",
  High: "Level 3",
};

const AVATAR_COLORS = ["#B4805A", "#5C6B80", "#2A5DA6", "#7656D6", "#0E7C7B"];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatDob(isoDate: string): string {
  if (!isoDate) return "—";
  const [year, month, day] = isoDate.split("-");
  return year && month && day ? `${month}/${day}/${year}` : isoDate;
}

export function clientFormValuesToDirectoryRow(
  values: ClientFormValues,
  existing?: ClientDirectoryRow,
): ClientDirectoryRow {
  const id = existing?.id ?? `cli-${Date.now()}`;
  const clientCode = existing?.clientCode ?? id.slice(-4).toUpperCase();

  return {
    id,
    clientCode,
    name: values.fullName,
    initials: getInitials(values.fullName),
    avatarColor:
      existing?.avatarColor ??
      AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
    residence: values.currentResidence,
    careLevel: CARE_LEVEL_TO_TIER[values.careLevel] ?? "Level 1",
    dob: formatDob(values.dob),
    guardianName: values.guardianName || "—",
    guardianPhone: values.guardianPhone || "—",
    medsCount: values.currentMedications.length,
    compliance: existing?.compliance ?? "Missing Docs",
    status: (values.status as ClientDirectoryStatus) ?? "Pending",
  };
}

const CARE_TIER_TO_LEVEL: Record<ClientCareLevel, string> = {
  "Level 1": "Low",
  "Level 2": "Medium",
  "Level 3": "High",
};

function parseDobToIso(dob: string): string {
  const [month, day, year] = dob.split("/");
  if (!month || !day || !year) return "";
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

export function clientDirectoryRowToFormValues(
  row: ClientDirectoryRow,
): ClientFormValues {
  return {
    ...createEmptyClientFormValues(),
    fullName: row.name,
    dob: parseDobToIso(row.dob),
    careLevel: CARE_TIER_TO_LEVEL[row.careLevel] ?? "Low",
    status: row.status === "On Leave" ? "Inactive" : row.status,
    currentResidence: row.residence,
    guardianName: row.guardianName === "—" ? "" : row.guardianName,
    guardianPhone: row.guardianPhone === "—" ? "" : row.guardianPhone,
  };
}
