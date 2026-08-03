import {
  PRICING_PLANS,
  type BillingCycle,
  type PricingPlan,
} from "../pricingPage/pricingData";

export type { BillingCycle };

export type SignupStepId = "account" | "verify" | "password" | "plan";

export interface SignupStepMeta {
  id: SignupStepId;
  label: string;
}

export const SIGNUP_STEPS: SignupStepMeta[] = [
  { id: "account", label: "Account" },
  { id: "verify", label: "Verify" },
  { id: "password", label: "Password" },
  { id: "plan", label: "Plan" },
];

export interface SignupAccountData {
  firstName: string;
  lastName: string;
  organizationName: string;
  workEmail: string;
  phoneNumber: string;
}

export interface SignupPlanSelection {
  planId: string;
  userCount: number;
  billingCycle: BillingCycle;
}

export interface SignupBillingData {
  cardNumber: string;
  expiry: string;
  cvv: string;
  companyName: string;
  billingAddress: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
}

export const DEFAULT_PLAN_SELECTION: SignupPlanSelection = {
  planId: "professional",
  userCount: 25,
  billingCycle: "annually",
};

export function getPlanById(planId: string): PricingPlan {
  return (
    PRICING_PLANS.find((plan) => plan.id === planId) ??
    PRICING_PLANS.find((plan) => plan.mostPopular) ??
    PRICING_PLANS[0]
  );
}

// ---------------------------------------------------------------------------
// Mock API layer. Every function below returns a Promise shaped like a real
// network call would, with fake latency — swapping in a real backend later
// only touches this file.
// ---------------------------------------------------------------------------

function delay<T>(value: T, ms = 700): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export async function requestEmailVerification(email: string) {
  if (process.env.NODE_ENV !== "production") {
    console.info(`[mock] verification code sent to ${email}`);
  }
  return delay({ sent: true });
}

export async function confirmVerificationCode(email: string, code: string) {
  // Demo rule: any 6-digit code is accepted.
  void email;
  return delay({ verified: /^\d{6}$/.test(code) });
}

export async function createAccount(
  data: SignupAccountData & { password: string },
) {
  void data;
  return delay({ accountId: `acct_${Date.now()}` });
}

export async function submitSubscription(
  accountId: string,
  plan: SignupPlanSelection,
  billing: SignupBillingData,
) {
  void accountId;
  void plan;
  void billing;
  return delay({ subscriptionId: `sub_${Date.now()}` });
}
