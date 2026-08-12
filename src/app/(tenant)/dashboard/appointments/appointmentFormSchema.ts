import { z } from "zod";

import { APPOINTMENT_CLIENT_OPTIONS, APPOINTMENT_STAFF_OPTIONS } from "./data";
import type { FamilyRequestEntry, RequestType } from "./data";

export const appointmentFormSchema = z
  .object({
    appointmentType: z.string().min(1, "Appointment type is required"),
    clientId: z.string().min(1, "Select a client or family member"),
    clientName: z.string().optional(),
    residence: z.string().min(1, "Residence is required"),
    assignedStaffId: z.string().optional(),
    assignedStaffName: z.string().optional(),
    date: z.string().min(1, "Date is required"),
    time: z.string().min(1, "Time is required"),
    notes: z.string().optional(),
    status: z.enum(["Pending", "Approved", "Cancelled"]),
  })
  .superRefine((values, ctx) => {
    if (!values.clientName) {
      ctx.addIssue({
        path: ["clientId"],
        code: z.ZodIssueCode.custom,
        message: "Select a client or family member",
      });
    }
  });

export type AppointmentFormValues = z.infer<typeof appointmentFormSchema>;

export function createEmptyAppointmentFormValues(): AppointmentFormValues {
  return {
    appointmentType: "",
    clientId: "",
    clientName: "",
    residence: "",
    assignedStaffId: "",
    assignedStaffName: "",
    date: "",
    time: "",
    notes: "",
    status: "Pending",
  };
}

function formatDisplayDate(value?: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

function parseDisplayDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

export function appointmentToFormValues(entry: FamilyRequestEntry): AppointmentFormValues {
  if (entry.details) return entry.details as AppointmentFormValues;

  const client = APPOINTMENT_CLIENT_OPTIONS.find((option) => option.name === entry.client);
  const staff = entry.assignedStaff
    ? APPOINTMENT_STAFF_OPTIONS.find((option) => option.name === entry.assignedStaff)
    : undefined;
  const status: AppointmentFormValues["status"] =
    entry.status === "Approved" ? "Approved" : entry.status === "Cancelled" ? "Cancelled" : "Pending";

  return {
    ...createEmptyAppointmentFormValues(),
    appointmentType: entry.purpose || entry.requestType,
    clientId: client?.id ?? "",
    clientName: entry.client,
    residence: entry.residence,
    assignedStaffId: staff?.id ?? "",
    assignedStaffName: entry.assignedStaff ?? "",
    date: parseDisplayDate(entry.requestedDate),
    time: entry.time,
    status,
  };
}

function generateRequestId(): string {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `APT-${new Date().getFullYear()}-${suffix}`;
}

export function formValuesToAppointment(
  values: AppointmentFormValues,
  existing?: FamilyRequestEntry,
): FamilyRequestEntry {
  const requestType: RequestType = values.appointmentType === "Family Visit" ? "Family Visit" : "Appointment";

  return {
    id: existing?.id ?? `apt-${Date.now()}`,
    requestId: existing?.requestId ?? generateRequestId(),
    client: values.clientName || "—",
    requestedBy: existing?.requestedBy ?? "You",
    relationship: existing?.relationship ?? "Care Team",
    requestType,
    requestedDate: formatDisplayDate(values.date) || existing?.requestedDate || "",
    time: values.time,
    residence: values.residence,
    purpose: values.appointmentType,
    status: values.status,
    reviewedBy: values.status === "Approved" ? (existing?.reviewedBy ?? "You") : (existing?.reviewedBy ?? null),
    assignedStaff: values.assignedStaffName || null,
    details: values,
  };
}
