import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";
import type { BillingCycle, PricingPlan } from "../pricingData";

interface PlanCardProps {
  plan: PricingPlan;
  monthlyTotal: number | null;
  userCount: number;
  billingCycle: BillingCycle;
}

export default function PlanCard({
  plan,
  monthlyTotal,
  userCount,
  billingCycle,
}: PlanCardProps) {
  const highlighted = Boolean(plan.mostPopular);
  const ctaHref =
    plan.id === "enterprise"
      ? "/contact"
      : `/signup/account?plan=${plan.id}&users=${userCount}&cycle=${billingCycle}`;

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between rounded-2xl bg-white p-6 pb-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-[33px] sm:pb-[34px] ${
        highlighted
          ? "border-2 border-secondary shadow-[0px_10px_30px_0px_rgba(16,42,67,0.08)]"
          : "border border-border shadow-[0px_1px_2px_0px_rgba(16,42,67,0.05)]"
      }`}
    >
      {highlighted && (
        <span className="absolute -top-[11px] left-1/2 -translate-x-1/2 rounded-full bg-secondary px-4 py-1.5 font-manrope text-[12px] font-bold tracking-[0.042em] text-white uppercase">
          Most popular
        </span>
      )}

      <div>
        <h3 className="font-outfit text-[22px] leading-[25.3px] font-semibold tracking-[-0.02em] text-primary-navy-dark">
          {plan.name}
        </h3>
        <p className="mt-1.5 font-manrope text-[14.5px] leading-[23.2px] text-muted-foreground">
          {plan.description}
        </p>

        <div className="mt-[18px] flex items-baseline gap-1">
          {plan.pricePerUserMonthly === null ? (
            <span className="font-outfit text-[36px] leading-[36px] font-bold text-primary-navy-dark sm:text-[46px] sm:leading-[46px]">
              Custom
            </span>
          ) : (
            <>
              <span className="font-outfit text-[36px] leading-[36px] font-bold text-primary-navy-dark sm:text-[46px] sm:leading-[46px]">
                ${plan.pricePerUserMonthly}
              </span>
              <span className="font-manrope text-[16px] text-muted-foreground">
                / user · mo
              </span>
            </>
          )}
        </div>

        {monthlyTotal !== null && (
          <p className="mt-1 font-manrope text-[13px] text-muted-foreground">
            ≈ ${monthlyTotal.toLocaleString()} / mo for {userCount} users
          </p>
        )}

        <ul className="mt-[22px] flex flex-col gap-3.5 pb-2">
          {plan.featureList.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#E7F4F4]">
                <Check size={13} strokeWidth={3} className="text-secondary" />
              </span>
              <span className="font-manrope text-[14.5px] leading-[23.2px] text-primary-navy-dark">
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Button
        render={<Link href={ctaHref} />}
        nativeButton={false}
        variant={plan.ctaVariant}
        className="mt-9 w-full py-3"
      >
        {plan.ctaLabel}
      </Button>
    </div>
  );
}
