import { z } from "zod";

import type { DailyLogEntry, HandoverAlert, PriorityNote } from "./data";

export const RECORD_TYPE_OPTIONS = [
  {
    value: "Daily Log" as const,
    label: "Daily Log",
    description: "Record resident care activities and observations",
  },
  {
    value: "Shift Handover" as const,
    label: "Shift Handover",
    description: "Share important notes between shifts",
  },
];

export const logEntryFormSchema = z
  .object({
    recordType: z.enum(["Daily Log", "Shift Handover"]),

    // Context
    residence: z.string().min(1, "Select a residence"),
    client: z.string().optional(),
    shift: z.string().optional(),
    staff: z.string().optional(),
    fromStaff: z.string().optional(),
    toShift: z.string().optional(),
    relatedClients: z.array(z.string()),

    // Care Details (Daily Log)
    mood: z.string().optional(),
    sleep: z.string().optional(),
    hygiene: z.string().optional(),
    meals: z.string().optional(),
    activities: z.string().optional(),
    communityOuting: z.boolean(),
    outingNotes: z.string().optional(),

    // Notes & Checklist (Daily Log)
    behaviorNotes: z.string().optional(),
    appointmentNotes: z.string().optional(),
    wellnessCheckCompleted: z.boolean(),
    bedCheckCompleted: z.boolean(),
    voiceNote: z.custom<File[]>().optional(),
    attachment: z.custom<File[]>().optional(),
    submissionStatus: z.string().optional(),

    // Important Notes (Shift Handover)
    importantNotes: z.string().optional(),
    medicationReminder: z.string().optional(),
    behaviorAlert: z.string().optional(),

    // Follow-up (Shift Handover)
    followUpRequired: z.boolean(),
    assignedToStaff: z.string().optional(),
    priority: z.string().optional(),
    taskNotes: z.string().optional(),

    // Flag for Attention (shared, last step of either flow)
    flagForAttention: z.boolean(),
    flagCategory: z.string().optional(),
    flagNote: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.recordType === "Daily Log") {
      if (!values.client) {
        ctx.addIssue({ path: ["client"], code: z.ZodIssueCode.custom, message: "Client is required" });
      }
      if (!values.staff) {
        ctx.addIssue({ path: ["staff"], code: z.ZodIssueCode.custom, message: "Staff is required" });
      }
      if (!values.mood) {
        ctx.addIssue({ path: ["mood"], code: z.ZodIssueCode.custom, message: "Mood is required" });
      }
      if (!values.activities) {
        ctx.addIssue({
          path: ["activities"],
          code: z.ZodIssueCode.custom,
          message: "Activities are required",
        });
      }
      if (!values.behaviorNotes) {
        ctx.addIssue({
          path: ["behaviorNotes"],
          code: z.ZodIssueCode.custom,
          message: "Behavior notes are required",
        });
      }
    } else {
      if (!values.fromStaff) {
        ctx.addIssue({ path: ["fromStaff"], code: z.ZodIssueCode.custom, message: "From Staff is required" });
      }
      if (!values.importantNotes) {
        ctx.addIssue({
          path: ["importantNotes"],
          code: z.ZodIssueCode.custom,
          message: "Important notes are required",
        });
      }
    }
    if (values.flagForAttention) {
      if (!values.flagCategory) {
        ctx.addIssue({ path: ["flagCategory"], code: z.ZodIssueCode.custom, message: "Select a category" });
      }
      if (!values.flagNote) {
        ctx.addIssue({ path: ["flagNote"], code: z.ZodIssueCode.custom, message: "Flag note is required" });
      }
    }
  });

export type LogEntryFormValues = z.infer<typeof logEntryFormSchema>;

export function createEmptyLogEntryFormValues(
  recordType: LogEntryFormValues["recordType"] = "Daily Log",
): LogEntryFormValues {
  return {
    recordType,

    residence: "",
    client: "",
    shift: "",
    staff: "",
    fromStaff: "",
    toShift: "",
    relatedClients: [],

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

    importantNotes: "",
    medicationReminder: "",
    behaviorAlert: "",

    followUpRequired: false,
    assignedToStaff: "",
    priority: "Medium",
    taskNotes: "",

    flagForAttention: false,
    flagCategory: "",
    flagNote: "",
  };
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const AVATAR_COLORS = ["#B4805A", "#5C6B80", "#2A5DA6", "#7656D6", "#0E7C7B", "#E3A050"];

function parseShiftPeriod(shiftLabel: string | undefined): DailyLogEntry["shift"] {
  const value = (shiftLabel ?? "").toLowerCase();
  if (value.includes("afternoon")) return "Afternoon";
  if (value.includes("evening")) return "Evening";
  if (value.includes("night")) return "Night";
  return "Morning";
}

export function logEntryFormValuesToDailyLogEntry(
  values: LogEntryFormValues,
  existing?: DailyLogEntry,
): DailyLogEntry {
  const status: DailyLogEntry["status"] = values.flagForAttention
    ? "Flagged"
    : values.submissionStatus === "Submitted"
      ? "Submitted"
      : "Draft";

  const logType: DailyLogEntry["logType"] = values.behaviorNotes
    ? "Behavior Alert"
    : values.mood || values.sleep
      ? "Sleep / Mood"
      : "Care Note";

  const now = new Date();

  return {
    id: existing?.id ?? `log-${Date.now()}`,
    residentName: values.client ?? "",
    residentId: existing?.residentId ?? Math.floor(1000 + Math.random() * 9000).toString(),
    residence: values.residence,
    unit: existing?.unit ?? null,
    submittedAt: existing?.submittedAt ?? now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    shift: parseShiftPeriod(values.shift),
    logType,
    submittedByName: values.staff ?? "",
    submittedByInitials: initialsOf(values.staff ?? "?"),
    submittedByColor:
      existing?.submittedByColor ?? AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
    status,
    details: values,
  };
}

export function logEntryFormValuesToHandoverAlert(
  values: LogEntryFormValues,
  existing?: HandoverAlert,
): HandoverAlert {
  const [fromShift, toShiftLabel] = (values.toShift ?? "→").split("→").map((part) => part.trim());
  const alertingCount = [values.medicationReminder, values.behaviorAlert, values.flagForAttention].filter(
    Boolean,
  ).length;

  return {
    alertingCount,
    fromShift: fromShift || "Current",
    toShift: toShiftLabel || "Next Shift",
    title: values.medicationReminder
      ? "Medication Reminder"
      : values.behaviorAlert
        ? "Behavior Alert"
        : "Shift Handover Notes",
    description: values.importantNotes ?? "",
    fromStaff: values.fromStaff ?? "",
    toStaff: values.assignedToStaff || "Unassigned",
    updatedLabel: "Updated just now",
    status: existing?.status ?? "Pending",
    details: values,
  };
}

export function logEntryFormValuesToPriorityNote(values: LogEntryFormValues): PriorityNote | null {
  if (!values.flagForAttention || !values.flagCategory || !values.flagNote) return null;

  return {
    id: `note-${Date.now()}`,
    category: values.flagCategory as PriorityNote["category"],
    text: values.flagNote,
  };
}

export function dailyLogEntryToFormValues(entry: DailyLogEntry): LogEntryFormValues {
  if (entry.details) return entry.details as LogEntryFormValues;

  return {
    ...createEmptyLogEntryFormValues("Daily Log"),
    residence: entry.residence,
    client: entry.residentName,
    staff: entry.submittedByName,
    submissionStatus: entry.status === "Flagged" ? "Draft" : entry.status,
    flagForAttention: entry.status === "Flagged",
  };
}

export function handoverAlertToFormValues(handover: HandoverAlert): LogEntryFormValues {
  if (handover.details) return handover.details as LogEntryFormValues;

  return {
    ...createEmptyLogEntryFormValues("Shift Handover"),
    fromStaff: handover.fromStaff,
    toShift: `${handover.fromShift} → ${handover.toShift}`,
    assignedToStaff: handover.toStaff,
    importantNotes: handover.description,
  };
}
