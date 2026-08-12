import { z } from "zod";

import type { UserAccessStatus, UserDirectoryRow } from "./data";

export const ROLE_OPTIONS = [
  { value: "Manager", label: "Manager" },
  { value: "HR / Training Admin", label: "HR / Training Admin" },
  { value: "Compliance Officer", label: "Compliance Officer" },
  { value: "Finance / Payroll Admin", label: "Finance / Payroll Admin" },
  { value: "Staff / Care Worker", label: "Staff / Care Worker" },
  { value: "Tenant Admin", label: "Tenant Admin" },
  { value: "Additional Tenant Admin", label: "Additional Tenant Admin" },
];

export const EMPLOYMENT_TYPE_OPTIONS = [
  { value: "Full-Time", label: "Full-Time" },
  { value: "Part-Time", label: "Part-Time" },
  { value: "Contract", label: "Contract" },
  { value: "PRN", label: "PRN" },
];

export const STATUS_OPTIONS = [
  { value: "Active", label: "Active" },
  { value: "Pending", label: "Pending" },
  { value: "Inactive", label: "Inactive" },
];

export const PAYMENT_DURATION_OPTIONS = [
  { value: "Weekly", label: "Weekly" },
  { value: "Bi-Weekly", label: "Bi-Weekly" },
  { value: "Semi-Monthly", label: "Semi-Monthly" },
  { value: "Monthly", label: "Monthly" },
];

export const RELATIONSHIP_OPTIONS = [
  { value: "Spouse", label: "Spouse" },
  { value: "Parent", label: "Parent" },
  { value: "Child", label: "Child" },
  { value: "Sibling", label: "Sibling" },
  { value: "Friend", label: "Friend" },
  { value: "Other", label: "Other" },
];

export const RESIDENCE_OPTIONS = [
  { value: "Sunrise House", label: "Sunrise House" },
  { value: "Lakeside Home", label: "Lakeside Home" },
];

const userDocumentSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Document name is required"),
  file: z.custom<File[]>().optional(),
  expiryDate: z.string().optional(),
});

export type UserDocument = z.infer<typeof userDocumentSchema>;

export const userFormSchema = z.object({
  // Step 1 — Personal Information
  photo: z.custom<File[]>().optional(),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
  phone: z.string().optional(),
  dob: z.string().optional(),
  address: z.string().optional(),

  // Step 2 — Emergency Contact
  emergencyContactName: z.string().min(1, "Emergency contact name is required"),
  emergencyContactPhone: z.string().min(1, "Emergency contact phone is required"),
  relationship: z.string().optional(),
  alternativeContact: z.string().optional(),

  // Step 3 — Employment Information
  userId: z.string().min(1, "User ID is required"),
  role: z.string().min(1, "Select a role"),
  employmentType: z.string().min(1, "Select an employment type"),
  hireDate: z.string().min(1, "Hire date is required"),
  hourlyRate: z.string().optional(),
  status: z.string().min(1, "Select a status"),
  paymentDuration: z.string().min(1, "Select a payment duration"),
  trainingRecords: z.string().optional(),

  // Step 4 — Residence Assignment
  assignedResidences: z.array(z.string()).min(1, "Assign at least one residence"),
  primaryResidence: z.string().optional(),

  // Step 5 — Compliance & Expiry Tracking (incl. Documents & Certifications)
  documents: z.array(userDocumentSchema),

  // Step 6 — Account Setup
  sendInvite: z.boolean(),
  webAccess: z.boolean(),
  mobileAccess: z.boolean(),
  twoFactorEnabled: z.boolean(),
});

export type UserFormValues = z.infer<typeof userFormSchema>;

let userIdCounter = 3309;

export function createEmptyUserFormValues(): UserFormValues {
  return {
    photo: [],
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    address: "",

    emergencyContactName: "",
    emergencyContactPhone: "",
    relationship: "",
    alternativeContact: "",

    userId: `U-${userIdCounter++}`,
    role: "",
    employmentType: "Full-Time",
    hireDate: "",
    hourlyRate: "",
    status: "Active",
    paymentDuration: "Bi-Weekly",
    trainingRecords: "",

    assignedResidences: [],
    primaryResidence: "",

    documents: [],

    sendInvite: true,
    webAccess: true,
    mobileAccess: true,
    twoFactorEnabled: false,
  };
}

const EXPIRING_SOON_DAYS = 30;

export function computeDocumentStatus(
  expiryDate?: string,
): "Valid" | "Expiring" | "Expired" | undefined {
  if (!expiryDate) return undefined;
  const expiry = new Date(expiryDate);
  if (Number.isNaN(expiry.getTime())) return undefined;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const daysUntilExpiry = Math.ceil(
    (expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (daysUntilExpiry < 0) return "Expired";
  if (daysUntilExpiry <= EXPIRING_SOON_DAYS) return "Expiring";
  return "Valid";
}

const AVATAR_COLORS = ["#B4805A", "#5C6B80", "#2A5DA6", "#7656D6", "#0E7C7B", "#1E3A5F", "#61758D"];

function getInitials(firstName: string, lastName: string): string {
  const first = firstName.trim().charAt(0);
  const last = lastName.trim().charAt(0);
  return `${first}${last}`.toUpperCase() || "?";
}

export function userFormValuesToDirectoryRow(
  values: UserFormValues,
  existing?: UserDirectoryRow,
): UserDirectoryRow {
  const id = existing?.id ?? `usr-${Date.now()}`;
  const name = `${values.firstName} ${values.lastName}`.trim();

  return {
    id,
    userCode: values.userId,
    name,
    initials: getInitials(values.firstName, values.lastName),
    avatarColor:
      existing?.avatarColor ??
      AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
    email: values.email,
    phone: values.phone || existing?.phone || "",
    role: values.role,
    residenceAccess: values.assignedResidences,
    webAccess: values.webAccess,
    mobileAccess: values.mobileAccess,
    twoFactorEnabled: values.twoFactorEnabled,
    lastLogin: existing?.lastLogin ?? null,
    status: (values.status as UserAccessStatus) ?? "Active",
  };
}

export function userDirectoryRowToFormValues(row: UserDirectoryRow): UserFormValues {
  const [firstName, ...rest] = row.name.split(" ");

  return {
    ...createEmptyUserFormValues(),
    firstName: firstName ?? "",
    lastName: rest.join(" "),
    email: row.email,
    phone: row.phone,
    userId: row.userCode,
    role: row.role,
    status: row.status,
    assignedResidences: row.residenceAccess,
    primaryResidence: row.residenceAccess[0] ?? "",
    webAccess: row.webAccess,
    mobileAccess: row.mobileAccess,
    twoFactorEnabled: row.twoFactorEnabled,
  };
}
