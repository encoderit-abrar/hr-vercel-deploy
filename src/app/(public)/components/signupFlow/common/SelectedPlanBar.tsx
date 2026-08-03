import Link from "next/link";
import type { PricingPlan } from "../../pricingPage/pricingData";

interface SelectedPlanBarProps {
  plan: PricingPlan;
  className?: string;
}

export default function SelectedPlanBar({ plan, className }: SelectedPlanBarProps) {
  const priceLabel =
    plan.pricePerUserMonthly === null
      ? "Custom pricing"
      : `$${plan.pricePerUserMonthly}/user/mo`;

  return (
    <div
      className={`flex flex-col items-start gap-2 rounded-[13px] border border-[#CFE6E3] bg-[#F1F8F7] px-[18px] py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-0 ${className ?? ""}`}
    >
      <div className="flex flex-col gap-0.5">
        <span className="font-manrope text-[11.5px] font-bold tracking-[0.0435em] text-secondary uppercase">
          Selected Plan
        </span>
        <span className="font-outfit text-[15px] font-bold text-primary-navy-dark">
          {plan.name} Plan · {priceLabel}
        </span>
      </div>
      <Link
        href="/pricing"
        className="font-manrope text-[13px] font-bold text-secondary"
      >
        Change plan
      </Link>
    </div>
  );
}
