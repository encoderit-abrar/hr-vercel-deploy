export type SubscriptionPlan = "Basic" | "Standard" | "Professional" | "Enterprise";
export type BillingCycle = "Monthly" | "Yearly";
export type SubscriptionStatus = "Active" | "Trial" | "Suspended";

export interface PlanSubscription {
  id: string;
  plan: SubscriptionPlan;
  billingCycle: BillingCycle;
  seatsUsed: number;
  seatsTotal: number | null;
  renewalDate: string;
  status: SubscriptionStatus;
  mrr: number;
}

export const INITIAL_SUBSCRIPTIONS: PlanSubscription[] = [
  {
    id: "1",
    plan: "Enterprise",
    billingCycle: "Yearly",
    seatsUsed: 350,
    seatsTotal: null,
    renewalDate: "Jun 11, 2024",
    status: "Active",
    mrr: 1499,
  },
  {
    id: "2",
    plan: "Professional",
    billingCycle: "Monthly",
    seatsUsed: 120,
    seatsTotal: 150,
    renewalDate: "Jun 8, 2024",
    status: "Active",
    mrr: 199,
  },
  {
    id: "3",
    plan: "Standard",
    billingCycle: "Monthly",
    seatsUsed: 8,
    seatsTotal: 75,
    renewalDate: "Jun 5, 2024",
    status: "Trial",
    mrr: 0,
  },
  {
    id: "4",
    plan: "Professional",
    billingCycle: "Yearly",
    seatsUsed: 64,
    seatsTotal: 150,
    renewalDate: "Jun 3, 2024",
    status: "Active",
    mrr: 199,
  },
  {
    id: "5",
    plan: "Enterprise",
    billingCycle: "Yearly",
    seatsUsed: 210,
    seatsTotal: null,
    renewalDate: "May 30, 2024",
    status: "Active",
    mrr: 1499,
  },
  {
    id: "6",
    plan: "Enterprise",
    billingCycle: "Monthly",
    seatsUsed: 95,
    seatsTotal: null,
    renewalDate: "May 28, 2024",
    status: "Suspended",
    mrr: 0,
  },
  {
    id: "7",
    plan: "Professional",
    billingCycle: "Monthly",
    seatsUsed: 47,
    seatsTotal: 150,
    renewalDate: "May 22, 2024",
    status: "Active",
    mrr: 199,
  },
  {
    id: "8",
    plan: "Standard",
    billingCycle: "Monthly",
    seatsUsed: 5,
    seatsTotal: 75,
    renewalDate: "May 15, 2024",
    status: "Suspended",
    mrr: 0,
  },
];
