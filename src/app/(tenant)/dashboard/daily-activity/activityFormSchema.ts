import { z } from "zod";

import type { ActivityEntry } from "./data";
import { ACTIVITY_CLIENT_OPTIONS, ACTIVITY_STAFF_OPTIONS, DEFAULT_STAFF_MEMBER } from "./activityFormOptions";

export const activityFormSchema = z.object({
  clientId: z.string().min(1, "Select a client"),
  clientName: z.string().optional(),
  type: z.string().min(1, "Activity type is required"),
  description: z.string().min(1, "Activity description is required"),
  notes: z.string().optional(),
  files: z.custom<File[]>().optional(),
  staffId: z.string().min(1, "Staff member is required"),
  staffName: z.string().optional(),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
});

export type ActivityFormValues = z.infer<typeof activityFormSchema>;

export function createEmptyActivityFormValues(): ActivityFormValues {
  return {
    clientId: "",
    clientName: "",
    type: "",
    description: "",
    notes: "",
    files: [],
    staffId: DEFAULT_STAFF_MEMBER.id,
    staffName: DEFAULT_STAFF_MEMBER.name,
    date: "",
    time: "",
  };
}

function parseDisplayDateTime(dateTime: string): { date: string; time: string } {
  const [datePart, timePart] = dateTime.split(" · ");
  const parsed = new Date(datePart ?? "");
  return {
    date: Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString().slice(0, 10),
    time: timePart ?? "",
  };
}

export function activityToFormValues(activity: ActivityEntry): ActivityFormValues {
  if (activity.details) return activity.details as ActivityFormValues;

  const client = ACTIVITY_CLIENT_OPTIONS.find((option) => option.name === activity.clientName);
  const staff = ACTIVITY_STAFF_OPTIONS.find((option) => option.name === activity.recordedByName);
  const { date, time } = parseDisplayDateTime(activity.dateTime);

  return {
    ...createEmptyActivityFormValues(),
    clientId: client?.id ?? "",
    clientName: activity.clientName,
    type: activity.type,
    description: activity.description,
    notes: activity.notes ?? "",
    staffId: staff?.id ?? DEFAULT_STAFF_MEMBER.id,
    staffName: activity.recordedByName,
    date,
    time,
  };
}

function formatDisplayDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
}

function generateActivityId(): string {
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `ACT-${new Date().getFullYear()}-${suffix}`;
}

export function formValuesToActivity(values: ActivityFormValues, existing?: ActivityEntry): ActivityEntry {
  const client = ACTIVITY_CLIENT_OPTIONS.find((option) => option.id === values.clientId);
  const staff = ACTIVITY_STAFF_OPTIONS.find((option) => option.id === values.staffId);
  const attachments = (values.files ?? []).map((file) => ({
    name: file.name,
    size: `${(file.size / 1024).toFixed(0)} KB`,
  }));

  return {
    id: existing?.id ?? `act-${Date.now()}`,
    activityId: existing?.activityId ?? generateActivityId(),
    clientName: values.clientName || client?.name || "—",
    clientResidence: existing?.clientResidence ?? client?.subtitle.split(" · ")[0] ?? "",
    clientCareLevel: existing?.clientCareLevel ?? client?.subtitle.split(" · ")[1] ?? "",
    type: values.type as ActivityEntry["type"],
    description: values.description,
    notes: values.notes,
    recordedByName: values.staffName || staff?.name || "Unassigned",
    recordedByInitials: (values.staffName || staff?.name || "—")
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase(),
    recordedByRole: staff?.subtitle ?? existing?.recordedByRole ?? "",
    dateTime: `${formatDisplayDate(values.date)} · ${values.time}`,
    status: existing?.status ?? "Pending Review",
    attachments: existing?.attachments?.length ? existing.attachments : attachments,
    timeline: existing?.timeline ?? [{ timestamp: values.time, description: `Activity recorded by ${values.staffName || staff?.name}` }],
    details: values,
  };
}
