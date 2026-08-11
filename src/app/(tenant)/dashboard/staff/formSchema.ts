import { z } from "zod";

import type {
  StaffCertificationStatus,
  StaffDirectoryRow,
  StaffDutyStatus,
  StaffEmploymentType,
} from "./data";

export const ROLE_OPTIONS = [
  { value: "Head Nurse", label: "Head Nurse" },
  { value: "RN Nurse", label: "RN Nurse" },
  { value: "LPN Nurse", label: "LPN Nurse" },
  { value: "Caregiver", label: "Caregiver" },
  { value: "Facility Manager", label: "Facility Manager" },
  { value: "Administrator", label: "Administrator" },
  { value: "Other", label: "Other" },
];

export const EMPLOYMENT_TYPE_OPTIONS = [
  { value: "Full-Time", label: "Full-Time" },
  { value: "Part-Time", label: "Part-Time" },
  { value: "Contract", label: "Contract" },
  { value: "PRN", label: "PRN" },
];

export const DUTY_STATUS_OPTIONS = [
  { value: "Active", label: "Active" },
  { value: "On Leave", label: "On Leave" },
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
  { value: "Oakwood Gardens", label: "Oakwood Gardens" },
  { value: "Pinecrest Assisted", label: "Pinecrest Assisted" },
];

const staffDocumentSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Document name is required"),
  file: z.custom<File[]>().optional(),
  expiryDate: z.string().optional(),
});

export type StaffDocument = z.infer<typeof staffDocumentSchema>;

export const staffFormSchema = z.object({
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
  staffId: z.string().min(1, "Staff ID is required"),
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
  documents: z.array(staffDocumentSchema),

  // Step 6 — Account Setup
  sendInvite: z.boolean(),
});

export type StaffFormValues = z.infer<typeof staffFormSchema>;

let staffIdCounter = 2205;

export function createEmptyStaffFormValues(): StaffFormValues {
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

    staffId: `S-${staffIdCounter++}`,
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
  };
}

const EXPIRING_SOON_DAYS = 30;

export function computeDocumentStatus(
  expiryDate?: string,
): StaffCertificationStatus | undefined {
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

const STATUS_PRIORITY: Record<StaffCertificationStatus, number> = {
  Expired: 2,
  Expiring: 1,
  Valid: 0,
};

function summarizeComplianceStatus(documents: StaffDocument[]): {
  status: StaffCertificationStatus;
  note?: string;
} {
  let worst: { status: StaffCertificationStatus; expiryDate: string } | null = null;

  for (const doc of documents) {
    const status = computeDocumentStatus(doc.expiryDate);
    if (!status || !doc.expiryDate) continue;
    if (!worst || STATUS_PRIORITY[status] > STATUS_PRIORITY[worst.status]) {
      worst = { status, expiryDate: doc.expiryDate };
    }
  }

  if (!worst) return { status: "Valid" };

  if (worst.status === "Expiring") {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const days = Math.ceil(
      (new Date(worst.expiryDate).getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );
    return { status: "Expiring", note: `${days}D` };
  }

  return { status: worst.status };
}

const AVATAR_COLORS = ["#B4805A", "#5C6B80", "#2A5DA6", "#7656D6", "#0E7C7B"];

function getInitials(firstName: string, lastName: string): string {
  const first = firstName.trim().charAt(0);
  const last = lastName.trim().charAt(0);
  return `${first}${last}`.toUpperCase() || "?";
}

export function staffFormValuesToDirectoryRow(
  values: StaffFormValues,
  existing?: StaffDirectoryRow,
): StaffDirectoryRow {
  const id = existing?.id ?? `stf-${Date.now()}`;
  const name = `${values.firstName} ${values.lastName}`.trim();
  const compliance = summarizeComplianceStatus(values.documents);

  const primaryResidence =
    values.primaryResidence ||
    (values.assignedResidences.length > 1
      ? `Multiple (${values.assignedResidences.length})`
      : values.assignedResidences[0] || "—");

  return {
    id,
    staffCode: values.staffId,
    name,
    initials: getInitials(values.firstName, values.lastName),
    avatarColor:
      existing?.avatarColor ??
      AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
    email: values.email,
    role: values.role,
    employmentType: (values.employmentType as StaffEmploymentType) ?? "Full-Time",
    primaryResidence,
    certificationStatus: compliance.status,
    certificationNote: compliance.note,
    trainingStatus: values.trainingRecords?.trim() ? "In Progress" : "Not Started",
    dutyStatus: (values.status as StaffDutyStatus) ?? "Active",
  };
}

export function staffDirectoryRowToFormValues(row: StaffDirectoryRow): StaffFormValues {
  const [firstName, ...rest] = row.name.split(" ");

  return {
    ...createEmptyStaffFormValues(),
    firstName: firstName ?? "",
    lastName: rest.join(" "),
    email: row.email,
    staffId: row.staffCode,
    role: row.role,
    employmentType: row.employmentType,
    status: row.dutyStatus,
    assignedResidences:
      row.primaryResidence && !row.primaryResidence.startsWith("Multiple")
        ? [row.primaryResidence]
        : [],
    primaryResidence: row.primaryResidence.startsWith("Multiple")
      ? ""
      : row.primaryResidence,
  };
}
