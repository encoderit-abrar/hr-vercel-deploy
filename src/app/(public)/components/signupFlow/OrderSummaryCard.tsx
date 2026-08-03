import { Button } from "@/components/ui/button";
import { Lock, RefreshCw, ShieldCheck } from "lucide-react";
import type { BillingCycle, PricingPlan } from "../pricingPage/pricingData";

interface OrderSummaryCardProps {
  plan: PricingPlan;
  userCount: number;
  billingCycle: BillingCycle;
  monthlyTotal: number | null;
  formId: string;
  submitting: boolean;
}

const trustItems = [
  { icon: Lock, label: "Secure payment" },
  { icon: RefreshCw, label: "Cancel anytime" },
  { icon: ShieldCheck, label: "30-day free trial" },
];

export default function OrderSummaryCard({
  plan,
  userCount,
  billingCycle,
  monthlyTotal,
  formId,
  submitting,
}: OrderSummaryCardProps) {
  const tax = 0;
  const total = (monthlyTotal ?? 0) + tax;

  return (
    <div className="flex w-full flex-col gap-5 rounded-2xl bg-primary-navy-dark p-6 lg:w-[240px] lg:shrink-0">
      <span className="font-manrope text-[14.5px] font-bold text-white">
        Order Summary
      </span>

      <div className="flex flex-col gap-1 border-b border-white/12 pb-4">
        <span className="font-manrope text-[14.5px] font-bold text-white">
          {plan.name} Plan
        </span>
        <span className="font-manrope text-[13px] text-white/60">
          {userCount} Users · {billingCycle === "annually" ? "Annual" : "Monthly"}{" "}
          billing
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <span className="font-manrope text-[13.5px] text-white/70">
            Subscription
          </span>
          <span className="font-manrope text-[13.5px] text-white/70">
            {monthlyTotal === null ? "Custom" : `$${monthlyTotal.toLocaleString()}`}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-manrope text-[13.5px] text-white/70">Tax</span>
          <span className="font-manrope text-[13.5px] text-white/70">${tax}</span>
        </div>
      </div>

      <div className="flex items-baseline justify-between border-t border-white/12 pt-4">
        <span className="font-manrope text-[15px] font-bold text-white">Total</span>
        <span className="flex items-baseline gap-1">
          <span className="font-outfit text-[22px] font-extrabold text-white">
            {monthlyTotal === null ? "Custom" : `$${total.toLocaleString()}`}
          </span>
          {monthlyTotal !== null && (
            <span className="font-outfit text-[12px] text-white/60">/ mo</span>
          )}
        </span>
      </div>

      <Button
        type="submit"
        form={formId}
        variant="secondary"
        disabled={submitting}
        className="w-full py-3.5"
      >
        {submitting ? "Processing…" : "Start Free Trial"}
      </Button>

      <div className="flex flex-col gap-2">
        {trustItems.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2">
            <Icon size={14} className="text-white/50" />
            <span className="font-manrope text-[12px] text-white/60">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
