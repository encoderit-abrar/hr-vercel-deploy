import { z } from "zod";

export const PLAN_TYPE_OPTIONS = ["Trial", "Paid", "Enterprise"] as const;
export const BILLING_CYCLE_OPTIONS = ["Monthly", "Quarterly", "Yearly"] as const;
export const PLAN_STATUS_OPTIONS = ["Active", "Draft", "Archived"] as const;
export const RESIDENCE_TYPE_OPTIONS = [
  "Nursing Home",
  "Independent Living",
  "Group Home",
  "Senior Home",
  "Memory Care",
  "Disability Support Services",
  "Home Care Agencies",
  "Assisted Living & Nursing Homes",
  "Residential Treatment & Mental Health Facilities",
  "Foster Care Agencies",
  "Shelters & Transitional Housing",
] as const;
export type PlanStatus = (typeof PLAN_STATUS_OPTIONS)[number];
export type PlanType = (typeof PLAN_TYPE_OPTIONS)[number];
export type BillingCycle = (typeof BILLING_CYCLE_OPTIONS)[number];
export type ResidenceType = (typeof RESIDENCE_TYPE_OPTIONS)[number];

export interface PlanFeatureService {
  id: string;
  label: string;
}

export interface PlanFeatureGroup {
  id: string;
  label: string;
  services: PlanFeatureService[];
}

/**
 * One group per tenant-panel module (matches the tenant sidebar exactly);
 * each group's services are the individually toggleable capabilities within
 * that module that a plan can grant.
 */
export const PLAN_FEATURE_GROUPS: PlanFeatureGroup[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    services: [
      { id: "dashboard_view", label: "Dashboard Access" },
      { id: "dashboard_customizeWidgets", label: "Custom Widget Configuration" },
    ],
  },
  {
    id: "residences",
    label: "Residences",
    services: [
      { id: "residences_view", label: "Residence Directory" },
      { id: "residences_create", label: "Residence Onboarding" },
      { id: "residences_edit", label: "Residence Profile Management" },
      { id: "residences_delete", label: "Residence Deactivation" },
    ],
  },
  {
    id: "staff",
    label: "Staff",
    services: [
      { id: "staff_view", label: "Staff Directory" },
      { id: "staff_create", label: "Staff Onboarding" },
      { id: "staff_edit", label: "Staff Profile Management" },
      { id: "staff_delete", label: "Staff Offboarding" },
      { id: "staff_export", label: "Staff Data Export" },
    ],
  },
  {
    id: "scheduling",
    label: "Scheduling",
    services: [
      { id: "scheduling_view", label: "Schedule Visibility" },
      { id: "scheduling_createShifts", label: "Shift Creation" },
      { id: "scheduling_editShifts", label: "Shift Adjustments" },
      { id: "scheduling_deleteShifts", label: "Shift Cancellation" },
      { id: "scheduling_assignStaff", label: "Staff Shift Assignment" },
    ],
  },
  {
    id: "attendance",
    label: "Attendance",
    services: [
      { id: "attendance_view", label: "Attendance Tracking" },
      { id: "attendance_clockInOut", label: "Clock In / Clock Out" },
      { id: "attendance_editTimesheets", label: "Timesheet Adjustments" },
      { id: "attendance_export", label: "Attendance Reporting Export" },
    ],
  },
  {
    id: "dailyLogs",
    label: "Daily Logs",
    services: [
      { id: "dailyLogs_view", label: "Daily Log Access" },
      { id: "dailyLogs_create", label: "Daily Log Entry" },
      { id: "dailyLogs_edit", label: "Daily Log Amendments" },
    ],
  },
  {
    id: "incidents",
    label: "Incidents",
    services: [
      { id: "incidents_view", label: "Incident Visibility" },
      { id: "incidents_report", label: "Incident Reporting" },
      { id: "incidents_edit", label: "Incident Case Updates" },
      { id: "incidents_delete", label: "Incident Record Removal" },
    ],
  },
  {
    id: "medicationMar",
    label: "Medication MAR",
    services: [
      { id: "medicationMar_view", label: "MAR Visibility" },
      {
        id: "medicationMar_record",
        label: "Medication Administration Recording",
      },
      { id: "medicationMar_edit", label: "MAR Entry Adjustments" },
      { id: "medicationMar_delete", label: "MAR Record Removal" },
    ],
  },
  {
    id: "inventory",
    label: "Inventory",
    services: [
      { id: "inventory_view", label: "Inventory Visibility" },
      { id: "inventory_add", label: "Inventory Stocking" },
      { id: "inventory_edit", label: "Inventory Adjustments" },
      { id: "inventory_delete", label: "Inventory Removal" },
    ],
  },
  {
    id: "users",
    label: "Users",
    services: [
      { id: "users_view", label: "User Directory" },
      { id: "users_create", label: "User Provisioning" },
      { id: "users_edit", label: "User Profile Management" },
      { id: "users_delete", label: "User Deprovisioning" },
      { id: "users_manageRoles", label: "Role Assignment" },
    ],
  },
  {
    id: "reportsAnalytics",
    label: "Reports & Analytics",
    services: [
      { id: "reportsAnalytics_view", label: "Reporting Dashboard Access" },
      { id: "reportsAnalytics_export", label: "Report Exporting" },
      { id: "reportsAnalytics_createCustom", label: "Custom Report Builder" },
    ],
  },
  {
    id: "complianceAudit",
    label: "Compliance & Audit",
    services: [
      { id: "complianceAudit_view", label: "Audit Trail Visibility" },
      { id: "complianceAudit_export", label: "Audit Log Exporting" },
      {
        id: "complianceAudit_manageChecklists",
        label: "Compliance Checklist Management",
      },
    ],
  },
  {
    id: "financePayroll",
    label: "Finance & Payroll",
    services: [
      { id: "financePayroll_view", label: "Payroll Visibility" },
      { id: "financePayroll_edit", label: "Payroll Adjustments" },
      { id: "financePayroll_approve", label: "Payroll Approval" },
      { id: "financePayroll_export", label: "Payroll Data Export" },
    ],
  },
  {
    id: "documentsManagement",
    label: "Documents Management",
    services: [
      { id: "documentsManagement_view", label: "Document Library Access" },
      { id: "documentsManagement_upload", label: "Document Uploading" },
      { id: "documentsManagement_edit", label: "Document Revisions" },
      { id: "documentsManagement_delete", label: "Document Archiving" },
    ],
  },
  {
    id: "appointments",
    label: "Appointments",
    services: [
      { id: "appointments_view", label: "Appointment Visibility" },
      { id: "appointments_create", label: "Appointment Scheduling" },
      { id: "appointments_edit", label: "Appointment Rescheduling" },
      { id: "appointments_cancel", label: "Appointment Cancellation" },
    ],
  },
  {
    id: "supportTickets",
    label: "Support & Tickets",
    services: [
      { id: "supportTickets_view", label: "Ticket Visibility" },
      { id: "supportTickets_create", label: "Ticket Submission" },
      { id: "supportTickets_edit", label: "Ticket Case Management" },
      { id: "supportTickets_close", label: "Ticket Resolution" },
    ],
  },
];

export const TOTAL_FEATURE_SERVICE_COUNT = PLAN_FEATURE_GROUPS.reduce(
  (total, group) => total + group.services.length,
  0,
);

export type PlanFeatureId = string;

export const planFormSchema = z.object({
  name: z.string().min(1, "Plan name is required"),
  code: z.string().optional(),
  type: z.enum(PLAN_TYPE_OPTIONS),
  description: z.string().optional(),

  monthlyPrice: z.string().min(1, "Monthly price is required"),
  annualPrice: z.string().optional(),
  billingCycle: z.enum(BILLING_CYCLE_OPTIONS),
  currency: z.string(),
  trialPeriod: z.string(),

  maxSeats: z.string().min(1, "Maximum seats is required"),
  maxLocations: z.string().optional(),
  maxClients: z.string().optional(),
  storageLimitGb: z.string().optional(),

  features: z.record(z.string(), z.boolean()),

  status: z.enum(PLAN_STATUS_OPTIONS),
  recommended: z.boolean(),
  residenceTypes: z
    .array(z.string())
    .min(1, "Select at least one residence type"),
});

export type PlanFormValues = z.infer<typeof planFormSchema>;

export interface Plan extends PlanFormValues {
  id: string;
}

function defaultFeatures(enabledModuleIds: string[]): Record<string, boolean> {
  const features: Record<string, boolean> = {};
  for (const group of PLAN_FEATURE_GROUPS) {
    const moduleEnabled = enabledModuleIds.includes(group.id);
    for (const service of group.services) {
      features[service.id] = moduleEnabled;
    }
  }
  return features;
}

export function createEmptyPlanFormValues(): PlanFormValues {
  return {
    name: "",
    code: "",
    type: "Paid",
    description: "",
    monthlyPrice: "",
    annualPrice: "",
    billingCycle: "Monthly",
    currency: "USD — US Dollar ($)",
    trialPeriod: "14 days",
    maxSeats: "",
    maxLocations: "",
    maxClients: "",
    storageLimitGb: "",
    features: defaultFeatures(["dashboard", "scheduling", "attendance"]),
    status: "Draft",
    recommended: false,
    residenceTypes: [],
  };
}

export function planToFormValues(plan: Plan): PlanFormValues {
  // Plan is a structural superset of PlanFormValues (adds `id`), so it's
  // already assignable — no need to strip anything.
  return plan;
}

export function formValuesToPlan(values: PlanFormValues, existingId?: string): Plan {
  return {
    id: existingId ?? crypto.randomUUID(),
    ...values,
  };
}

export const INITIAL_PLANS: Plan[] = [
  {
    id: "1",
    name: "Basic",
    code: "plan_basic",
    type: "Paid",
    description:
      "For small teams getting started with essential scheduling and attendance tracking.",
    monthlyPrice: "49.00",
    annualPrice: "470.00",
    billingCycle: "Monthly",
    currency: "USD — US Dollar ($)",
    trialPeriod: "14 days",
    maxSeats: "25",
    maxLocations: "1",
    maxClients: "100",
    storageLimitGb: "10",
    features: defaultFeatures([
      "dashboard",
      "residences",
      "staff",
      "scheduling",
      "attendance",
    ]),
    status: "Active",
    recommended: false,
    residenceTypes: ["Independent Living"],
  },
  {
    id: "2",
    name: "Standard",
    code: "plan_standard",
    type: "Paid",
    description:
      "For growing teams that need medication tracking and incident reporting.",
    monthlyPrice: "99.00",
    annualPrice: "950.00",
    billingCycle: "Monthly",
    currency: "USD — US Dollar ($)",
    trialPeriod: "14 days",
    maxSeats: "75",
    maxLocations: "3",
    maxClients: "400",
    storageLimitGb: "50",
    features: defaultFeatures([
      "dashboard",
      "residences",
      "staff",
      "scheduling",
      "attendance",
      "dailyLogs",
      "incidents",
      "medicationMar",
      "documentsManagement",
    ]),
    status: "Active",
    recommended: false,
    residenceTypes: ["Independent Living", "Senior Home"],
  },
  {
    id: "3",
    name: "Professional",
    code: "plan_pro",
    type: "Paid",
    description:
      "For growing care organizations that need advanced scheduling, medication oversight, and reporting across multiple locations.",
    monthlyPrice: "149.00",
    annualPrice: "1430.00",
    billingCycle: "Monthly",
    currency: "USD — US Dollar ($)",
    trialPeriod: "14 days",
    maxSeats: "200",
    maxLocations: "10",
    maxClients: "1000",
    storageLimitGb: "250",
    features: defaultFeatures([
      "dashboard",
      "residences",
      "staff",
      "scheduling",
      "attendance",
      "dailyLogs",
      "incidents",
      "medicationMar",
      "documentsManagement",
      "inventory",
      "reportsAnalytics",
      "appointments",
      "supportTickets",
    ]),
    status: "Active",
    recommended: true,
    residenceTypes: [
      "Nursing Home",
      "Independent Living",
      "Senior Home",
      "Group Home",
    ],
  },
  {
    id: "4",
    name: "Enterprise",
    code: "plan_enterprise",
    type: "Enterprise",
    description:
      "Custom pricing for large multi-site organizations with dedicated support and unlimited usage.",
    monthlyPrice: "",
    annualPrice: "",
    billingCycle: "Yearly",
    currency: "USD — US Dollar ($)",
    trialPeriod: "30 days",
    maxSeats: "",
    maxLocations: "",
    maxClients: "",
    storageLimitGb: "",
    features: defaultFeatures(PLAN_FEATURE_GROUPS.map((group) => group.id)),
    status: "Active",
    recommended: false,
    residenceTypes: [...RESIDENCE_TYPE_OPTIONS],
  },
];
