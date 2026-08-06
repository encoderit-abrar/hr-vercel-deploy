export interface GeneralSettings {
  profilePhotoFile?: File;
  profilePhotoUrl?: string;
  platformName: string;
  platformUrl: string;
  timezone: string;
  dateFormat: string;
  timeFormat: string;
  itemsPerPage: string;
  sessionTimeout: string;
  requireEmailVerification: boolean;
  allowSelfRegistration: boolean;
  enableTwoFactorAuth: boolean;
}

export const TIMEZONE_OPTIONS = [
  "(UTC−05:00) Eastern Time",
  "(UTC−06:00) Central Time",
  "(UTC−07:00) Mountain Time",
  "(UTC−08:00) Pacific Time",
  "(UTC+00:00) UTC",
].map((label) => ({ value: label, label }));

export const DATE_FORMAT_OPTIONS = [
  { value: "MM/DD/YYYY", label: "MM/DD/YYYY" },
  { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
  { value: "YYYY-MM-DD", label: "YYYY-MM-DD" },
];

export const TIME_FORMAT_OPTIONS = [
  { value: "12-hour (AM/PM)", label: "12-hour (AM/PM)" },
  { value: "24-hour", label: "24-hour" },
];

export const ITEMS_PER_PAGE_OPTIONS = ["10", "25", "50", "100"].map(
  (label) => ({ value: label, label }),
);

export const SESSION_TIMEOUT_OPTIONS = [
  "15 minutes",
  "30 minutes",
  "1 hour",
  "4 hours",
  "Never",
].map((label) => ({ value: label, label }));

export interface SubscriptionDetails {
  plan: string;
  status: "Active" | "Trial" | "Past Due";
  billingCycle: string;
  seatsUsed: number;
  seatsLimit: number;
  amount: number;
  renewalDate: string;
  paymentMethod: string;
}

export interface NotificationModuleRow {
  id: string;
  module: string;
  category: string;
  push: boolean;
  email: boolean;
  inApp: boolean;
}

export interface RecipientGroup {
  id: string;
  name: string;
  description: string;
  members: string[];
}

export interface NotificationSettings {
  matrix: NotificationModuleRow[];
  missedShiftAlert: string;
  lateMedicationWindow: string;
  dailyLogReminder: string;
  soundAlerts: boolean;
  recipientGroups: RecipientGroup[];
}

export const SHIFT_ALERT_OPTIONS = [
  "After 5 minutes",
  "After 15 minutes",
  "After 30 minutes",
].map((label) => ({ value: label, label }));

export const MEDICATION_WINDOW_OPTIONS = [
  "10 minutes overdue",
  "15 minutes overdue",
  "30 minutes overdue",
].map((label) => ({ value: label, label }));

export const DAILY_LOG_REMINDER_OPTIONS = [
  "07:00 AM",
  "08:00 AM",
  "09:00 AM",
].map((label) => ({ value: label, label }));

export type ConcurrentSessionsMode = "Single" | "Limited" | "Unlimited";

export interface SecurityAuditEntry {
  id: string;
  event: string;
  user: string;
  ipAddress: string;
  timestamp: string;
  result: "Success" | "Blocked" | "Updated";
}

export interface SecuritySettings {
  multiFactorAuth: boolean;
  strictPasswordPolicy: boolean;
  ipRangeRestriction: boolean;
  autoLogoutTimer: string;
  concurrentSessions: ConcurrentSessionsMode;
  auditLog: SecurityAuditEntry[];
}

export const AUTO_LOGOUT_OPTIONS = [
  "15 minutes",
  "30 minutes",
  "1 hour",
  "4 hours",
].map((label) => ({ value: label, label }));

export type InvoiceStatus = "Paid" | "Pending" | "Overdue";

export interface Invoice {
  id: string;
  invoiceId: string;
  plan: string;
  amount: number;
  billingPeriod: string;
  dueDate: string;
  status: InvoiceStatus;
}

export interface TenantSettings {
  general: GeneralSettings;
  subscription: SubscriptionDetails;
  notifications: NotificationSettings;
  security: SecuritySettings;
  invoices: Invoice[];
}

export const INITIAL_SETTINGS: TenantSettings = {
  general: {
    platformName: "HR Ops Super Admin Portal",
    platformUrl: "https://portal.acmecorp.health",
    timezone: "(UTC−05:00) Eastern Time",
    dateFormat: "MM/DD/YYYY",
    timeFormat: "12-hour (AM/PM)",
    itemsPerPage: "25",
    sessionTimeout: "30 minutes",
    requireEmailVerification: true,
    allowSelfRegistration: false,
    enableTwoFactorAuth: true,
  },
  subscription: {
    plan: "Professional",
    status: "Active",
    billingCycle: "Monthly",
    seatsUsed: 42,
    seatsLimit: 75,
    amount: 1990,
    renewalDate: "Aug 12, 2026",
    paymentMethod: "Visa •••• 4242",
  },
  notifications: {
    matrix: [
      {
        id: "incidents",
        module: "Incidents & Emergencies",
        category: "Highest priority",
        push: true,
        email: true,
        inApp: true,
      },
      {
        id: "medication",
        module: "Medication (MAR)",
        category: "Clinical",
        push: true,
        email: true,
        inApp: true,
      },
      {
        id: "operations",
        module: "Daily Operations",
        category: "Operations",
        push: false,
        email: true,
        inApp: true,
      },
      {
        id: "finance",
        module: "Finance & Payroll",
        category: "Administrative",
        push: false,
        email: true,
        inApp: true,
      },
    ],
    missedShiftAlert: "After 15 minutes",
    lateMedicationWindow: "15 minutes overdue",
    dailyLogReminder: "08:00 AM",
    soundAlerts: true,
    recipientGroups: [
      {
        id: "incident-leads",
        name: "Critical Incident Leads",
        description: "Escalation contacts for critical incidents",
        members: ["Maria Lopez", "Priya Kapoor", "+2 more"],
      },
      {
        id: "clinical-supervisors",
        name: "Clinical Supervisors",
        description: "Lead Supervisor · Charge Nurse",
        members: ["Dr. Elena Ruiz", "Tom Nkosi"],
      },
      {
        id: "compliance-reviewers",
        name: "Compliance Reviewers",
        description: "Weekly digest enabled",
        members: ["Aisha Reed", "James Walsh", "+1 more"],
      },
      {
        id: "ai-routing",
        name: "AI Smart Routing",
        description: "Active · routing to best-available responder",
        members: [],
      },
    ],
  },
  security: {
    multiFactorAuth: true,
    strictPasswordPolicy: true,
    ipRangeRestriction: false,
    autoLogoutTimer: "30 minutes",
    concurrentSessions: "Limited",
    auditLog: [
      {
        id: "audit-1",
        event: "Successful 2FA Login",
        user: "sarah.jones@acme.health",
        ipAddress: "10.0.4.21",
        timestamp: "Jul 18 · 08:41",
        result: "Success",
      },
      {
        id: "audit-2",
        event: "Failed Login Attempt",
        user: "unknown@external",
        ipAddress: "203.0.113.88",
        timestamp: "Jul 18 · 07:12",
        result: "Blocked",
      },
      {
        id: "audit-3",
        event: "Permission Change",
        user: "admin@acme.health",
        ipAddress: "10.0.4.2",
        timestamp: "Jul 17 · 16:55",
        result: "Updated",
      },
    ],
  },
  invoices: [
    {
      id: "1",
      invoiceId: "INV-2026-0142",
      plan: "Professional",
      amount: 1990,
      billingPeriod: "Jul 12 - Aug 11, 2026",
      dueDate: "Jul 11, 2026",
      status: "Paid",
    },
    {
      id: "2",
      invoiceId: "INV-2026-0131",
      plan: "Professional",
      amount: 1990,
      billingPeriod: "Jun 12 - Jul 11, 2026",
      dueDate: "Jun 11, 2026",
      status: "Paid",
    },
    {
      id: "3",
      invoiceId: "INV-2026-0119",
      plan: "Professional",
      amount: 1990,
      billingPeriod: "May 12 - Jun 11, 2026",
      dueDate: "May 11, 2026",
      status: "Paid",
    },
    {
      id: "4",
      invoiceId: "INV-2026-0108",
      plan: "Standard",
      amount: 990,
      billingPeriod: "Apr 12 - May 11, 2026",
      dueDate: "Apr 11, 2026",
      status: "Overdue",
    },
    {
      id: "5",
      invoiceId: "INV-2026-0097",
      plan: "Standard",
      amount: 990,
      billingPeriod: "Mar 12 - Apr 11, 2026",
      dueDate: "Mar 11, 2026",
      status: "Paid",
    },
  ],
};
