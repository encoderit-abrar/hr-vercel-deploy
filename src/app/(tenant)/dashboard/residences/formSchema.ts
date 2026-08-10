import { z } from "zod";

import type { ResidenceSummary, ResidenceType } from "./data";

export type ResidenceLifecycleStatus = "Active" | "Pending" | "Inactive";

export const RESIDENCE_TYPE_OPTIONS: {
  value: ResidenceType;
  label: string;
  description: string;
}[] = [
  { value: "Assisted Living", label: "Assisted Living", description: "Supported daily living" },
  { value: "Skilled Nursing", label: "Nursing Home", description: "24/7 clinical care" },
  { value: "Memory Care", label: "Memory Care", description: "Dementia specialised" },
  { value: "Independent Living", label: "Independent Living", description: "Minimal assistance" },
  { value: "Group Home", label: "Group Home", description: "Everything in the group home" },
];

export const LIFECYCLE_STATUS_OPTIONS: {
  value: ResidenceLifecycleStatus;
  label: string;
}[] = [
  { value: "Active", label: "Active" },
  { value: "Pending", label: "Pending" },
  { value: "Inactive", label: "Inactive" },
];

export const TIME_ZONE_OPTIONS = [
  { value: "America/Los_Angeles", label: "America/Los_Angeles (PST)" },
  { value: "America/Denver", label: "America/Denver (MST)" },
  { value: "America/Chicago", label: "America/Chicago (CST)" },
  { value: "America/New_York", label: "America/New_York (EST)" },
];

export const SERVICE_TYPE_OPTIONS = [
  { value: "Residential Care", label: "Residential Care" },
  { value: "Memory Care", label: "Memory Care" },
  { value: "Skilled Nursing", label: "Skilled Nursing" },
  { value: "Respite Care", label: "Respite Care" },
];

export const COUNTRY_OPTIONS = [
  { value: "United States", label: "United States" },
  { value: "Canada", label: "Canada" },
];

export const STAFF_OPTIONS = [
  { value: "stf-204", label: "R. Patel · RN" },
  { value: "stf-198", label: "M. Lee · CNA" },
  { value: "stf-211", label: "T. Nguyen · LPN" },
  { value: "stf-101", label: "S. Johnson · Manager" },
  { value: "stf-176", label: "D. Okoye · CNA" },
  { value: "stf-189", label: "G. Ahn · Activities" },
];

export const CARE_TEAM_OPTIONS = [
  { value: "dr-reed", label: "Dr. Alan Reed · Physician" },
  { value: "physio-team", label: "Physio Team" },
  { value: "dietitian", label: "Dietitian" },
  { value: "psych-consult", label: "Psych Consult" },
];

export const MANAGER_OPTIONS = [
  { value: "sarah-johnson", label: "Sarah Johnson" },
  { value: "robert-chen", label: "Robert Chen" },
  { value: "sarah-jenkins", label: "Sarah Jenkins" },
  { value: "david-okoye", label: "David Okoye" },
];

export const residenceFormSchema = z.object({
  // Step 1 — Basic Information
  name: z.string().min(1, "Residence name is required"),
  phone: z.string().optional(),
  emergencyContact: z.string().optional(),
  email: z.string().email("Enter a valid email").or(z.literal("")).optional(),
  type: z.custom<ResidenceType>((v) => typeof v === "string" && v.length > 0, {
    message: "Select a residence type",
  }),
  lifecycleStatus: z.custom<ResidenceLifecycleStatus>(
    (v) => typeof v === "string" && v.length > 0,
    { message: "Select a status" },
  ),

  // Step 2 — Address
  streetAddress: z.string().min(1, "Street address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State / region is required"),
  postalCode: z.string().min(1, "Postal code is required"),
  country: z.string().min(1, "Country is required"),
  latitude: z.string().optional(),
  longitude: z.string().optional(),
  timeZone: z.string().optional(),
  geofenceRadius: z.string().optional(),
  enableGpsTracking: z.boolean(),

  // Step 3 — Capacity & Operations
  totalBeds: z.string().min(1, "Total capacity is required"),
  availableBeds: z.string().optional(),
  operatingHours: z.string().optional(),
  operationsTimeZone: z.string().optional(),
  serviceType: z.string().optional(),
  operationsNotes: z.string().optional(),

  // Step 4 — Management & Staff
  primaryManager: z.string().min(1, "Primary manager is required"),
  assistantManager: z.string().optional(),
  assignedStaff: z.array(z.string()),
  careTeam: z.array(z.string()),
  managementPhone: z.string().optional(),
  managementEmail: z.string().email("Enter a valid email").or(z.literal("")).optional(),
});

export type ResidenceFormValues = z.infer<typeof residenceFormSchema>;

export function createEmptyResidenceFormValues(): ResidenceFormValues {
  return {
    name: "",
    phone: "",
    emergencyContact: "",
    email: "",
    type: "Assisted Living",
    lifecycleStatus: "Pending",
    streetAddress: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
    latitude: "",
    longitude: "",
    timeZone: "America/Los_Angeles",
    geofenceRadius: "150",
    enableGpsTracking: true,
    totalBeds: "",
    availableBeds: "",
    operatingHours: "",
    operationsTimeZone: "America/Los_Angeles",
    serviceType: "Residential Care",
    operationsNotes: "",
    primaryManager: "",
    assistantManager: "",
    assignedStaff: [],
    careTeam: [],
    managementPhone: "",
    managementEmail: "",
  };
}

export function residenceToFormValues(
  residence: ResidenceSummary,
): ResidenceFormValues {
  return {
    ...createEmptyResidenceFormValues(),
    name: residence.name,
    type: residence.type,
    lifecycleStatus: "Active",
    totalBeds: String(residence.capacityTotal),
    availableBeds: String(residence.capacityTotal - residence.capacityUsed),
    primaryManager: residence.primaryManager,
  };
}

export function formValuesToResidenceSummary(
  values: ResidenceFormValues,
  existing?: ResidenceSummary,
): ResidenceSummary {
  const totalBeds = Number(values.totalBeds) || existing?.capacityTotal || 0;
  const availableBeds = Number(values.availableBeds) || 0;

  return {
    id: existing?.id ?? `res-${Date.now()}`,
    name: values.name,
    address: `${values.streetAddress}, ${values.city}`,
    type: values.type,
    capacityTotal: totalBeds,
    capacityUsed: Math.max(totalBeds - availableBeds, 0),
    activeClients: existing?.activeClients ?? Math.max(totalBeds - availableBeds, 0),
    assignedStaff: existing?.assignedStaff ?? values.assignedStaff.length,
    primaryManager:
      MANAGER_OPTIONS.find((m) => m.value === values.primaryManager)?.label ??
      values.primaryManager,
    status: existing?.status ?? "Active",
    gpsRadiusMeters: Number(values.geofenceRadius) || 0,
  };
}
