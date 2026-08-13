import { z } from "zod";

import type { IncidentEntry } from "./data";
import { NOTIFICATION_PARTIES } from "./incidentFormOptions";

const notificationEntrySchema = z.object({
  party: z.string(),
  notified: z.boolean(),
  contactName: z.string().optional(),
  dateNotified: z.string().optional(),
});

export const incidentFormSchema = z.object({
  // Step 1 — Incident Details
  category: z.string().min(1, "Incident category is required"),
  categoryDetail: z.string().optional(),
  title: z.string().min(1, "Incident title is required"),
  date: z.string().min(1, "Incident date is required"),
  time: z.string().min(1, "Incident time is required"),
  endTime: z.string().optional(),
  severity: z.enum(["Critical", "High", "Medium", "Low"]),
  detectedDuring: z.string().optional(),
  description: z.string().min(1, "Incident description is required"),

  // Step 2 — Location & People
  residence: z.string().min(1, "Residence is required"),
  clientId: z.string().optional(),
  clientName: z.string().optional(),
  childIdNumber: z.string().optional(),
  cfsStatus: z.array(z.string()).optional(),
  cipName: z.string().optional(),
  cipOffice: z.string().optional(),
  reportedByStaffId: z.string().min(1, "Reported by staff is required"),
  reportedByStaffName: z.string().optional(),
  supervisorId: z.string().optional(),
  supervisorName: z.string().optional(),
  witnesses: z.array(z.string()).optional(),
  immediateAction: z.string().optional(),
  emergencyServicesContacted: z.boolean(),
  familyNotified: z.boolean(),

  // Step 3 — Investigation
  investigationStatus: z.enum(["Draft", "Submitted", "Under Investigation"]),
  investigatorId: z.string().optional(),
  investigatorName: z.string().optional(),
  investigationNotes: z.string().optional(),
  correctiveAction: z.string().optional(),
  followUpRequired: z.boolean(),
  followUpDueDate: z.string().optional(),
  assignedToId: z.string().optional(),
  assignedToName: z.string().optional(),
  debriefCompleted: z.boolean(),
  debriefDetails: z.string().optional(),
  childInformedOfRights: z.boolean().optional(),

  // Step 4 — Evidence & Submission
  evidenceFiles: z.custom<File[]>().optional(),
  transcription: z.string().optional(),
  notifications: z.array(notificationEntrySchema),
});

export type IncidentFormValues = z.infer<typeof incidentFormSchema>;
export type NotificationEntry = z.infer<typeof notificationEntrySchema>;

export function createEmptyIncidentFormValues(): IncidentFormValues {
  return {
    category: "",
    categoryDetail: "",
    title: "",
    date: "",
    time: "",
    endTime: "",
    severity: "Medium",
    detectedDuring: "",
    description: "",

    residence: "",
    clientId: "",
    clientName: "",
    childIdNumber: "",
    cfsStatus: [],
    cipName: "",
    cipOffice: "",
    reportedByStaffId: "",
    reportedByStaffName: "",
    supervisorId: "",
    supervisorName: "",
    witnesses: [],
    immediateAction: "",
    emergencyServicesContacted: false,
    familyNotified: false,

    investigationStatus: "Draft",
    investigatorId: "",
    investigatorName: "",
    investigationNotes: "",
    correctiveAction: "",
    followUpRequired: false,
    followUpDueDate: "",
    assignedToId: "",
    assignedToName: "",
    debriefCompleted: false,
    debriefDetails: "",
    childInformedOfRights: false,

    evidenceFiles: [],
    transcription: "",
    notifications: NOTIFICATION_PARTIES.map((party) => ({ party, notified: false })),
  };
}

export function incidentToFormValues(entry: IncidentEntry): IncidentFormValues {
  if (entry.details) return entry.details as IncidentFormValues;

  return {
    ...createEmptyIncidentFormValues(),
    category: entry.type,
    title: entry.title ?? entry.type,
    date: entry.date,
    time: entry.time,
    severity: entry.severity,
    description: entry.description,
    residence: entry.residence,
    clientName: entry.client,
    investigationStatus: entry.caseStatus,
  };
}

export function formValuesToIncident(
  values: IncidentFormValues,
  existing?: IncidentEntry,
): IncidentEntry {
  return {
    id: existing?.id ?? `inc-${Date.now()}`,
    incidentId: existing?.incidentId ?? `#INC-${Math.floor(1000 + Math.random() * 9000)}`,
    type: values.category,
    title: values.title,
    client: values.clientName || "—",
    residence: values.residence,
    severity: values.severity,
    date: values.date,
    time: values.time,
    supervisorStatus: existing?.supervisorStatus ?? "Pending",
    caseStatus: values.investigationStatus,
    description: values.description,
    details: values,
  };
}
