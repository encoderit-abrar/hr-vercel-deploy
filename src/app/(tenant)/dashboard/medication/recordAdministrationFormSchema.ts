import { z } from "zod";

import type { MedicationEntry, MedicationRecordType, MedicationStatus } from "./data";
import { MEDICATION_STAFF_DIRECTORY } from "./data";

export const MEDICATION_TYPE_FIELD_OPTIONS = [
  { value: "Tablet", label: "Tablet" },
  { value: "Capsule", label: "Capsule" },
  { value: "Injection", label: "Injection" },
  { value: "Liquid", label: "Liquid" },
  { value: "Other", label: "Other" },
];

export const ROUTE_FIELD_OPTIONS = [
  { value: "Oral", label: "Oral" },
  { value: "Injection", label: "Injection" },
  { value: "Topical", label: "Topical" },
  { value: "Other", label: "Other" },
];

export const ADMINISTRATION_STATUS_OPTIONS = [
  { value: "Administered", label: "Administered" },
  { value: "Refused", label: "Refused" },
  { value: "Held", label: "Held" },
  { value: "Missed", label: "Missed" },
  { value: "Not Available", label: "Not Available" },
];

export const recordAdministrationFormSchema = z
  .object({
    recordType: z.enum(["MAR", "PRN"]),

    // Medication Information
    residentId: z.string().optional(),
    residentName: z.string().min(1, "Resident is required"),
    residentInitials: z.string().optional(),
    residentAvatarColor: z.string().optional(),
    residentRoom: z.string().optional(),
    prescriber: z.string().optional(),
    residence: z.string().min(1, "Residence is required"),
    medication: z.string().min(1, "Medication name is required"),
    dosage: z.string().min(1, "Dosage is required"),
    medicationType: z.string().optional(),
    route: z.string().optional(),
    scheduledTime: z.string().optional(),
    administrationDate: z.string().optional(),

    // Administration Details
    administrationStatus: z.string().min(1, "Select an administration status"),
    actualTime: z.string().min(1, "Actual administration time is required"),
    witness: z.string().optional(),
    administeredById: z.string().optional(),
    administeredByName: z.string().min(1, "Administered By is required"),
    administeredByRole: z.string().optional(),
    administeredByInitials: z.string().optional(),
    clinicalNotes: z.string().optional(),

    // Safety Check
    safetyConfirmed: z.boolean(),
    identityVerified: z.boolean(),
    medicationVerified: z.boolean(),
    dosageVerified: z.boolean(),
    routeVerified: z.boolean(),
    timeVerified: z.boolean(),
    bloodPressure: z.string().optional(),
    heartRate: z.string().optional(),
    temperature: z.string().optional(),
    bloodSugar: z.string().optional(),

    // Documentation
    evidenceFiles: z.custom<File[]>().optional(),
    additionalNotes: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.recordType === "MAR") {
      if (!values.scheduledTime) {
        ctx.addIssue({ path: ["scheduledTime"], code: z.ZodIssueCode.custom, message: "Scheduled time is required" });
      }
      if (!values.administrationDate) {
        ctx.addIssue({
          path: ["administrationDate"],
          code: z.ZodIssueCode.custom,
          message: "Administration date is required",
        });
      }
    }
  });

export type RecordAdministrationFormValues = z.infer<typeof recordAdministrationFormSchema>;

export function createEmptyRecordAdministrationFormValues(
  recordType: MedicationRecordType = "MAR",
): RecordAdministrationFormValues {
  const defaultStaff = MEDICATION_STAFF_DIRECTORY[0];
  const today = new Date().toISOString().slice(0, 10);

  return {
    recordType,

    residentId: "",
    residentName: "",
    residentInitials: "",
    residentAvatarColor: "",
    residentRoom: "",
    prescriber: "",
    residence: "",
    medication: "",
    dosage: "",
    medicationType: "Tablet",
    route: "Oral",
    scheduledTime: "",
    administrationDate: recordType === "MAR" ? today : "",

    administrationStatus: "",
    actualTime: "",
    witness: "",
    administeredById: defaultStaff?.id ?? "",
    administeredByName: defaultStaff?.name ?? "",
    administeredByRole: defaultStaff?.role ?? "",
    administeredByInitials: defaultStaff?.initials ?? "",
    clinicalNotes: "",

    safetyConfirmed: false,
    identityVerified: false,
    medicationVerified: false,
    dosageVerified: false,
    routeVerified: false,
    timeVerified: false,
    bloodPressure: "",
    heartRate: "",
    temperature: "",
    bloodSugar: "",

    evidenceFiles: [],
    additionalNotes: "",
  };
}

function statusFromAdministrationStatus(
  administrationStatus: string,
): MedicationStatus {
  switch (administrationStatus) {
    case "Administered":
      return "Administered";
    case "Refused":
      return "Refused";
    case "Held":
      return "Held";
    case "Missed":
      return "Missed";
    default:
      return "Skipped";
  }
}

function formatScheduleTime(values: RecordAdministrationFormValues): string {
  return values.recordType === "PRN" ? "—" : values.scheduledTime || "—";
}

/** Reverse of statusFromAdministrationStatus, for entries with no form
 * snapshot (e.g. seed/table data never created through this modal). "Due"
 * and "Overdue" mean the dose hasn't been given yet, so they map to "" —
 * the form's own not-yet-administered state — rather than a bogus status. */
function administrationStatusFromMedicationStatus(status: MedicationStatus): string {
  switch (status) {
    case "Administered":
      return "Administered";
    case "Refused":
      return "Refused";
    case "Held":
      return "Held";
    case "Missed":
      return "Missed";
    case "Skipped":
      return "Not Available";
    case "Due":
    case "Overdue":
    default:
      return "";
  }
}

export function recordAdministrationFormValuesToMedicationEntry(
  values: RecordAdministrationFormValues,
  existing?: MedicationEntry,
): MedicationEntry {
  return {
    id: existing?.id ?? `${values.recordType.toLowerCase()}-${Date.now()}`,
    recordType: values.recordType,
    residentName: values.residentName,
    residentInitials: values.residentInitials || values.residentName.slice(0, 2).toUpperCase(),
    residentAvatarColor: values.residentAvatarColor || "#5C6B80",
    prescriber: values.prescriber ?? "",
    residence: values.residence,
    medication: values.medication,
    medicationDotColor: existing?.medicationDotColor ?? "#5C6B80",
    dosage: values.dosage,
    scheduleSlot: values.recordType === "PRN" ? "As Needed" : (existing?.scheduleSlot ?? "Morning"),
    scheduleTime: formatScheduleTime(values),
    lastAdministered: values.actualTime || existing?.lastAdministered || "—",
    nextDue: values.recordType === "PRN" ? "—" : values.scheduledTime || existing?.nextDue || "—",
    status: statusFromAdministrationStatus(values.administrationStatus),
    details: values,
  };
}

export function medicationEntryToFormValues(entry: MedicationEntry): RecordAdministrationFormValues {
  if (entry.details) return entry.details as RecordAdministrationFormValues;

  return {
    ...createEmptyRecordAdministrationFormValues(entry.recordType),
    residentName: entry.residentName,
    residentInitials: entry.residentInitials,
    residentAvatarColor: entry.residentAvatarColor,
    prescriber: entry.prescriber,
    residence: entry.residence,
    medication: entry.medication,
    dosage: entry.dosage,
    scheduledTime: entry.recordType === "PRN" ? "" : entry.scheduleTime,
    administrationStatus: administrationStatusFromMedicationStatus(entry.status),
  };
}
