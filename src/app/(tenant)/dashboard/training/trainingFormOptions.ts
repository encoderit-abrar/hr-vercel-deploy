import type { MultiSelectOption } from "@/components/shared/form/MultiSelectChips";
import type { SelectFieldOption } from "@/components/shared/form/SelectField";
import type {
  AssignToMode,
  CertificateStatus,
  ContentItemStatus,
  ContentItemType,
  TrainingCardBadge,
  TrainingHistoryAction,
  TrainingProgressStatus,
  TrainingStatus,
} from "./data";

export const PROGRESS_STATUS_VARIANT: Record<TrainingProgressStatus, "success" | "info" | "neutral" | "danger" | "warning"> = {
  Completed: "success",
  "In Progress": "info",
  "Not Started": "neutral",
  Overdue: "danger",
  "Failed — retake": "warning",
};

export const CERTIFICATE_STATUS_VARIANT: Record<CertificateStatus, "success" | "warning" | "danger"> = {
  Valid: "success",
  Expiring: "warning",
  Expired: "danger",
};

export const TRAINING_STATUS_VARIANT: Record<TrainingStatus, "success" | "neutral" | "info"> = {
  Active: "success",
  Draft: "neutral",
  Archived: "info",
};

export const CARD_BADGE_VARIANT: Record<TrainingCardBadge, "success" | "warning" | "danger"> = {
  Completed: "success",
  Pending: "warning",
  Overdue: "danger",
};

export const CONTENT_TYPE_LABEL: Record<ContentItemType, string> = {
  Video: "Video",
  PDF: "PDF",
  Document: "Document",
};

export const CONTENT_STATUS_VARIANT: Record<ContentItemStatus, "success" | "warning"> = {
  Completed: "success",
  Pending: "warning",
};

export const HISTORY_ACTION_VARIANT: Record<TrainingHistoryAction, "success" | "info" | "warning" | "danger" | "neutral"> = {
  Published: "success",
  Updated: "info",
  Completed: "success",
  Reminder: "warning",
  Overdue: "danger",
  Assigned: "neutral",
};

export const TRAINING_TAB_IDS = [
  "overview",
  "content",
  "quiz",
  "assignments",
  "completions",
  "certificates",
  "history",
] as const;

export type TrainingTabId = (typeof TRAINING_TAB_IDS)[number];

export const TRAINING_TAB_LABELS: Record<TrainingTabId, string> = {
  overview: "Overview",
  content: "Content",
  quiz: "Quiz",
  assignments: "Assignments",
  completions: "Completions",
  certificates: "Certificates",
  history: "History",
};

export function progressStatusFilterOptions(statuses: TrainingProgressStatus[]): SelectFieldOption[] {
  return [
    { value: "all", label: "All Status" },
    ...Array.from(new Set(statuses)).map((status) => ({ value: status, label: status })),
  ];
}

export function residenceFilterOptions(residences: string[]): SelectFieldOption[] {
  return [
    { value: "all", label: "All Residences" },
    ...Array.from(new Set(residences)).map((residence) => ({ value: residence, label: residence })),
  ];
}

export function staffFilterOptions(names: string[]): SelectFieldOption[] {
  return [
    { value: "all", label: "All Staffs" },
    ...Array.from(new Set(names)).map((name) => ({ value: name, label: name })),
  ];
}

export const CERTIFICATE_FILTER_OPTIONS: SelectFieldOption[] = [
  { value: "all", label: "All Certificate" },
  { value: "issued", label: "Certificate Issued" },
  { value: "none", label: "No Certificate" },
];

export interface TrainingStaffOption {
  id: string;
  name: string;
  role: string;
  residence: string;
}

export const TRAINING_STAFF_DIRECTORY: TrainingStaffOption[] = [
  { id: "st-1", name: "Rina Patel", role: "Support Worker", residence: "Maple Court" },
  { id: "st-2", name: "Marcus Lee", role: "Support Worker", residence: "Maple Court" },
  { id: "st-3", name: "Kayla Ng", role: "Support Worker", residence: "Sunrise House" },
  { id: "st-4", name: "Grace Ahn", role: "Compliance Lead", residence: "Cedar Grove" },
  { id: "st-5", name: "Priya Nair", role: "Registered Nurse", residence: "Cedar Grove" },
  { id: "st-6", name: "Aaron Lin", role: "Support Worker", residence: "Sunrise House" },
];

export const TRAINING_TYPE_OPTIONS: SelectFieldOption[] = [
  { value: "Course", label: "Course" },
  { value: "Document", label: "Document" },
  { value: "Video", label: "Video" },
];

export const TRAINING_CATEGORY_OPTIONS: SelectFieldOption[] = [
  { value: "Compliance", label: "Compliance" },
  { value: "Medication MAR", label: "Medication MAR" },
  { value: "Safeguarding", label: "Safeguarding" },
  { value: "Health & Safety", label: "Health & Safety" },
  { value: "Clinical", label: "Clinical" },
];

export const EXPIRY_PERIOD_OPTIONS: { value: "No Expiry" | "1 Year" | "2 Years" | "Custom"; label: string; description: string }[] = [
  { value: "No Expiry", label: "No Expiry", description: "Never expires" },
  { value: "1 Year", label: "1 Year", description: "Annual renewal" },
  { value: "2 Years", label: "2 Years", description: "Biennial renewal" },
  { value: "Custom", label: "Custom", description: "Set your own" },
];

export const DURATION_UNIT_OPTIONS: SelectFieldOption[] = [
  { value: "Months", label: "Months" },
  { value: "Years", label: "Years" },
];

export const QUESTION_TYPE_OPTIONS: SelectFieldOption[] = [
  { value: "Multiple Choice", label: "Multiple Choice" },
  { value: "True / False", label: "True / False" },
];

export const ASSIGN_TO_OPTIONS: { value: AssignToMode; label: string; description: string }[] = [
  { value: "All Staff", label: "All Staff", description: "Everyone across all residences" },
  { value: "Specific Roles", label: "Specific Roles", description: "RN, Support, Med Aide" },
  { value: "Specific Residence", label: "Specific Residence", description: "One or more locations" },
  { value: "Individual Staff", label: "Individual Staff", description: "Hand-pick people" },
];

export const ROLE_OPTIONS: MultiSelectOption[] = [
  { value: "Registered Nurse", label: "Registered Nurse" },
  { value: "Medication Aide", label: "Medication Aide" },
  { value: "Support Worker", label: "Support Worker" },
  { value: "Compliance Lead", label: "Compliance Lead" },
];

export const RESIDENCE_OPTIONS: MultiSelectOption[] = [
  { value: "Sunrise House", label: "Sunrise House" },
  { value: "Maple Court", label: "Maple Court" },
  { value: "Cedar Grove", label: "Cedar Grove" },
];

export const REMINDER_SCHEDULE_OPTIONS: MultiSelectOption[] = [
  { value: "7d", label: "7 days before due" },
  { value: "3d", label: "3 days before due" },
  { value: "due", label: "On due date" },
];

export const REMINDER_CHANNEL_OPTIONS: MultiSelectOption[] = [
  { value: "push", label: "Push Notification" },
  { value: "email", label: "Email" },
];
