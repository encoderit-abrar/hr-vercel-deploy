import { z } from "zod";

import type { Customer } from "../data";

export const PLAN_OPTIONS = [
  { value: "Basic", label: "Basic", price: "$49/mo", seats: "Up to 25 users" },
  { value: "Standard", label: "Standard", price: "$99/mo", seats: "Up to 75 users" },
  {
    value: "Professional",
    label: "Professional",
    price: "$199/mo",
    seats: "Up to 150 users",
  },
  {
    value: "Enterprise",
    label: "Enterprise",
    price: "Custom",
    seats: "Unlimited users",
  },
] as const;

export const INDUSTRY_OPTIONS = [
  "Healthcare Operations",
  "Assisted Living",
  "Home Care",
  "Behavioral Health",
  "Skilled Nursing",
  "Other",
].map((label) => ({ value: label, label }));

export const US_STATE_OPTIONS = [
  "Oregon",
  "California",
  "Washington",
  "Texas",
  "New York",
  "Florida",
].map((label) => ({ value: label, label }));

export const COUNTRY_OPTIONS = ["United States", "Canada", "United Kingdom"].map(
  (label) => ({ value: label, label }),
);

export const REGION_OPTIONS = [
  "US East (N. Virginia)",
  "US West (Oregon)",
  "EU (Frankfurt)",
  "Asia Pacific (Singapore)",
].map((label) => ({ value: label, label }));

export const ACCOUNT_OWNER_OPTIONS = [
  "Sarah Mitchell",
  "David Okafor",
  "Priya Raman",
  "Liam Foster",
].map((label) => ({ value: label, label }));

export const SUPPORT_TIER_OPTIONS = ["Standard", "Priority", "White Glove"].map(
  (label) => ({ value: label, label }),
);

export const PRIORITY_OPTIONS = ["Low", "Medium", "High"].map((label) => ({
  value: label,
  label,
}));

export const customerFormSchema = z.object({
  organizationName: z.string().min(1, "Organization name is required"),
  tenantId: z.string().min(1, "Tenant ID is required"),
  industry: z.string().optional(),
  organizationEmail: z
    .string()
    .min(1, "Organization email is required")
    .email("Enter a valid email address"),
  phone: z.string().optional(),
  website: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional(),

  adminFirstName: z.string().min(1, "Admin first name is required"),
  adminLastName: z.string().min(1, "Admin last name is required"),
  adminEmail: z
    .string()
    .min(1, "Admin email is required")
    .email("Enter a valid email address"),
  adminPhone: z.string().optional(),
  jobTitle: z.string().optional(),
  username: z.string().optional(),
  temporaryPassword: z.string().min(8, "Minimum 8 characters"),
  sendInvitationEmail: z.boolean(),

  plan: z.enum(["Basic", "Standard", "Professional", "Enterprise"]),
  billingCycle: z.enum(["Monthly", "Yearly"]),
  subscriptionFee: z.string().optional(),
  subscriptionStartDate: z.date(),
  renewalDate: z.date().optional(),
  userLimit: z.string().optional(),
  initialSeats: z.string().optional(),
  enableTrial: z.boolean(),
  trialEndDate: z.date().optional(),

  status: z.enum(["Active", "Trial", "Pending", "Suspended"]),
  environment: z.enum(["Production", "Staging"]),
  regionZone: z.string().optional(),
  enableWhiteLabel: z.boolean(),
  enableSso: z.boolean(),
  require2fa: z.boolean(),

  internalNotes: z.string().optional(),
  tags: z.string().optional(),
  accountOwner: z.string().optional(),
  supportTier: z.string().optional(),
  priorityLevel: z.string().optional(),
});

export type CustomerFormValues = z.infer<typeof customerFormSchema>;

const AVATAR_COLORS = [
  "bg-primary",
  "bg-accent-violet",
  "bg-secondary",
  "bg-warning",
  "bg-info",
  "bg-tag-plan-builder",
  "bg-avatar-teal",
  "bg-avatar-rose",
];

export function generateTenantId(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `TEN-${num}`;
}

export function generateTemporaryPassword(): string {
  const chars =
    "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%";
  let password = "";
  for (let i = 0; i < 12; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }
  return password;
}

export function createEmptyCustomerFormValues(): CustomerFormValues {
  return {
    organizationName: "",
    tenantId: generateTenantId(),
    industry: "",
    organizationEmail: "",
    phone: "",
    website: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
    adminFirstName: "",
    adminLastName: "",
    adminEmail: "",
    adminPhone: "",
    jobTitle: "",
    username: "",
    temporaryPassword: generateTemporaryPassword(),
    sendInvitationEmail: true,
    plan: "Enterprise",
    billingCycle: "Yearly",
    subscriptionFee: "",
    subscriptionStartDate: new Date(),
    renewalDate: undefined,
    userLimit: "",
    initialSeats: "",
    enableTrial: false,
    trialEndDate: undefined,
    status: "Active",
    environment: "Production",
    regionZone: "US East (N. Virginia)",
    enableWhiteLabel: false,
    enableSso: false,
    require2fa: true,
    internalNotes: "",
    tags: "",
    accountOwner: "",
    supportTier: "Standard",
    priorityLevel: "Low",
  };
}

function parseDisplayDate(display: string): Date | undefined {
  const parsed = new Date(display);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function pickAvatarColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

/** Maps a table row into form defaults for the edit modal. Fields not present
 * on the summary row (address, admin contact details, etc.) fall back to
 * sensible empty defaults since this is a frontend-only mock dataset. */
export function customerToFormValues(customer: Customer): CustomerFormValues {
  const base = createEmptyCustomerFormValues();
  const [adminFirstName = "", ...rest] = customer.admin.trim().split(/\s+/);
  const adminLastName = rest.join(" ");

  return {
    ...base,
    organizationName: customer.name,
    tenantId: customer.tenantId,
    organizationEmail: `contact@${customer.name.toLowerCase().replace(/[^a-z0-9]+/g, "")}.com`,
    adminFirstName,
    adminLastName,
    adminEmail: `${adminFirstName.toLowerCase() || "admin"}@${customer.name.toLowerCase().replace(/[^a-z0-9]+/g, "")}.com`,
    plan: customer.plan,
    status: customer.status,
    userLimit: String(customer.users),
    initialSeats: String(customer.users),
    renewalDate: parseDisplayDate(customer.renewalDate),
  };
}

export function formValuesToCustomer(
  values: CustomerFormValues,
  existing?: Customer,
): Customer {
  return {
    id: existing?.id ?? crypto.randomUUID(),
    name: values.organizationName,
    initials: getInitials(values.organizationName),
    avatarBg: existing?.avatarBg ?? pickAvatarColor(values.organizationName),
    tenantId: values.tenantId,
    plan: values.plan,
    admin: `${values.adminFirstName} ${values.adminLastName}`.trim(),
    users: Number(values.initialSeats || values.userLimit || 0) || 0,
    status: values.status,
    renewalDate: values.renewalDate
      ? formatDisplayDate(values.renewalDate)
      : (existing?.renewalDate ?? "—"),
  };
}
