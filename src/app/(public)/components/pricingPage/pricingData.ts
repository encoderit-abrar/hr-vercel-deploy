import {
  BarChart3,
  CalendarClock,
  GraduationCap,
  NotebookPen,
  ShieldCheck,
} from "lucide-react";
import MedicationIcon from "@/components/icons/MedicationIcon";
import type { ComponentType } from "react";

export type BillingCycle = "monthly" | "annually";

export const MIN_USERS = 1;
export const MAX_USERS = 120;
export const MIN_PAID_USERS = 5;
export const DEFAULT_USERS = 25;
export const ANNUAL_DISCOUNT = 0.2;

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
export type ResidenceType = (typeof RESIDENCE_TYPE_OPTIONS)[number];

export interface PricingHighlightFeature {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
}

/**
 * Demo/placeholder values. In production this whole module is replaced by
 * data fetched from the billing API — components below only depend on this
 * shape, not on where it came from.
 */
export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  /** null = custom/quote-based pricing (Enterprise) */
  pricePerUserMonthly: number | null;
  mostPopular?: boolean;
  ctaLabel: string;
  ctaVariant: "outline" | "default" | "secondary";
  featureList: string[];
  highlightFeatures?: PricingHighlightFeature[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For small teams getting organised.",
    pricePerUserMonthly: 4,
    ctaLabel: "Sign Up",
    ctaVariant: "outline",
    featureList: [
      "Scheduling & attendance",
      "Daily logs & incidents",
      "Up to 25 clients",
      "Email support",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    description: "For growing care providers.",
    pricePerUserMonthly: 9,
    mostPopular: true,
    ctaLabel: "Sign Up",
    ctaVariant: "secondary",
    featureList: [
      "Everything in Starter",
      "Electronic MAR & training",
      "Unlimited clients",
      "Advanced reports & finance",
      "Priority support",
    ],
    highlightFeatures: [
      { icon: CalendarClock, label: "Scheduling" },
      { icon: NotebookPen, label: "Daily Logs" },
      { icon: MedicationIcon, label: "Medication MAR" },
      { icon: GraduationCap, label: "Training" },
      { icon: BarChart3, label: "Reports" },
      { icon: ShieldCheck, label: "Compliance" },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For multi-site organisations.",
    pricePerUserMonthly: null,
    ctaLabel: "Contact Sales",
    ctaVariant: "default",
    featureList: [
      "Everything in Professional",
      "Multi-site dashboards",
      "SSO & custom roles",
      "Dedicated success manager",
      "SLA & onboarding",
    ],
  },
];

/** Which plan we'd recommend for a given number of users — demo tiering logic. */
export function recommendPlan(userCount: number): PricingPlan {
  if (userCount > 100) {
    return PRICING_PLANS.find((plan) => plan.id === "enterprise")!;
  }
  if (userCount >= 10) {
    return PRICING_PLANS.find((plan) => plan.id === "professional")!;
  }
  return PRICING_PLANS.find((plan) => plan.id === "starter")!;
}

export function calculateMonthlyTotal(
  plan: PricingPlan,
  userCount: number,
  cycle: BillingCycle,
) {
  if (plan.pricePerUserMonthly === null) return null;
  const base = plan.pricePerUserMonthly * userCount;
  return cycle === "annually" ? Math.round(base * (1 - ANNUAL_DISCOUNT)) : base;
}

/**
 * Compare-plans table data. Each top-level "feature" groups one or more
 * "services" — the table renders one bordered block per feature, with its
 * services listed underneath. Comes from the API in production.
 */
export interface CompareServiceRow {
  id: string;
  name: string;
  /** value per plan id: boolean → check/dash, string → custom label */
  availability: Record<string, boolean | string>;
}

export interface CompareFeatureGroup {
  id: string;
  name: string;
  services: CompareServiceRow[];
}

export const COMPARE_FEATURE_GROUPS: CompareFeatureGroup[] = [
  {
    id: "care-operations",
    name: "Care Operations",
    services: [
      {
        id: "scheduling",
        name: "Scheduling & Attendance",
        availability: { starter: true, professional: true, enterprise: true },
      },
      {
        id: "daily-logs",
        name: "Daily Logs & Incidents",
        availability: { starter: true, professional: true, enterprise: true },
      },
      {
        id: "mar",
        name: "Electronic MAR",
        availability: { starter: false, professional: true, enterprise: true },
      },
    ],
  },
  {
    id: "compliance-reporting",
    name: "Compliance & Reporting",
    services: [
      {
        id: "training",
        name: "Training & Compliance",
        availability: { starter: false, professional: true, enterprise: true },
      },
      {
        id: "reports",
        name: "Advanced Reports",
        availability: { starter: false, professional: true, enterprise: true },
      },
      {
        id: "finance",
        name: "Finance & Invoicing",
        availability: { starter: false, professional: true, enterprise: true },
      },
    ],
  },
  {
    id: "enterprise-controls",
    name: "Enterprise Controls",
    services: [
      {
        id: "multi-site",
        name: "Multi-site Dashboards",
        availability: { starter: false, professional: false, enterprise: true },
      },
      {
        id: "sso",
        name: "SSO & Custom Roles",
        availability: { starter: false, professional: false, enterprise: true },
      },
      {
        id: "success-manager",
        name: "Dedicated Success Manager",
        availability: { starter: false, professional: false, enterprise: true },
      },
      {
        id: "support",
        name: "Support",
        availability: {
          starter: "Email",
          professional: "Priority",
          enterprise: "24/7 + SLA",
        },
      },
    ],
  },
];
