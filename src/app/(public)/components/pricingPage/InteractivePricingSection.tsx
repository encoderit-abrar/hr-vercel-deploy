"use client";

import WidthContainer from "@/components/shared/WidthContainer";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import BillingCycleToggle from "./common/BillingCycleToggle";
import PlanCard from "./common/PlanCard";
import {
  ANNUAL_DISCOUNT,
  DEFAULT_USERS,
  MAX_USERS,
  MIN_PAID_USERS,
  MIN_USERS,
  PRICING_PLANS,
  RESIDENCE_TYPE_OPTIONS,
  calculateMonthlyTotal,
  recommendPlan,
  type BillingCycle,
} from "./pricingData";

function signupHref(
  planId: string,
  userCount: number,
  billingCycle: BillingCycle,
) {
  return `/signup/account?plan=${planId}&users=${userCount}&cycle=${billingCycle}`;
}

export default function InteractivePricingSection() {
  const [userCount, setUserCount] = useState(DEFAULT_USERS);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("annually");
  const [selectedResidenceTypes, setSelectedResidenceTypes] = useState<
    string[]
  >([]);

  const recommendedPlan = useMemo(() => recommendPlan(userCount), [userCount]);
  const estimatedTotal = useMemo(
    () => calculateMonthlyTotal(recommendedPlan, userCount, billingCycle),
    [recommendedPlan, userCount, billingCycle],
  );
  const estimatedMonthlyBase =
    recommendedPlan.pricePerUserMonthly !== null
      ? recommendedPlan.pricePerUserMonthly * userCount
      : null;

  const adjustUsers = (delta: number) => {
    setUserCount((count) =>
      Math.min(MAX_USERS, Math.max(MIN_USERS, count + delta)),
    );
  };

  return (
    <section className="py-10 lg:py-[60px]">
      <WidthContainer className="flex flex-col gap-9">
        {/* Trial banner */}
        <div className="relative flex flex-col items-center gap-6 overflow-hidden rounded-[26px] bg-[linear-gradient(154deg,#16293F_0%,#1E3A5F_54%,#0E7C7B_100%)] p-6 shadow-[0px_30px_60px_-24px_rgba(16,41,63,0.55)] sm:flex-row sm:gap-9 sm:p-11">
          <div className="absolute top-[-60px] right-[-40px] size-[280px] rounded-full bg-secondary/20" />

          <div className="relative flex size-[120px] shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#12A29F_0%,#0E7C7B_100%)] shadow-[0px_18px_40px_-12px_rgba(14,124,123,0.7)] sm:size-[172px]">
            <span className="font-outfit text-[36px] leading-[36px] font-bold text-white sm:text-[52px] sm:leading-[52px]">
              30
            </span>
            <span className="absolute bottom-[26px] font-manrope text-[12px] font-semibold text-white/90 sm:bottom-[38px] sm:text-[14px]">
              Days Free
            </span>
          </div>

          <div className="relative flex flex-1 flex-col gap-2 text-center sm:text-left">
            <h2 className="font-outfit text-[22px] leading-[26px] font-bold tracking-[-0.02em] text-white sm:text-[28px] sm:leading-[32px]">
              Start with the plan that fits your care organization
            </h2>
            <p className="font-manrope text-[14px] leading-[22px] text-white/70 sm:text-[15.5px] sm:leading-[24.8px]">
              Choose your team size and billing preference. Scale anytime as
              your organization grows.
            </p>
          </div>

          <Button
            render={
              <Link
                href={signupHref(recommendedPlan.id, userCount, billingCycle)}
              />
            }
            nativeButton={false}
            variant="secondary"
            className="relative shrink-0 px-[30px] py-3.5 shadow-[0px_12px_28px_-8px_rgba(14,124,123,0.7)]"
          >
            Get Started
          </Button>
        </div>

        {/* User count heading */}
        <div className="flex flex-col items-center gap-2.5 text-center">
          <h3 className="font-outfit text-[22px] leading-[27px] font-bold tracking-[-0.014em] text-primary-navy-dark sm:text-[28px] sm:leading-normal">
            How many users will use MediFlow?
          </h3>
          <p className="max-w-[540px] font-manrope text-[14px] leading-[22px] text-muted-foreground sm:text-[15px] sm:leading-[24px]">
            Count all staff members, administrators, and care team members who
            need access.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Calculator */}
          <div className="flex flex-col justify-center rounded-[22px] border border-border bg-[#F6F8FA] p-5 pb-6 sm:p-[34px] sm:pb-[30px]">
            <div className="flex flex-col items-center gap-1.5">
              <div className="flex items-center gap-0 rounded-2xl border border-[#E1E7EE] bg-white p-2 shadow-[0px_4px_14px_0px_rgba(16,41,63,0.05)]">
                <button
                  type="button"
                  aria-label="Decrease user count"
                  onClick={() => adjustUsers(-1)}
                  className="flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-[#EEF3F1] text-secondary transition-colors duration-200 hover:bg-[#E0EAE6] active:scale-95 sm:size-[44px]"
                >
                  <Minus size={18} />
                </button>
                <span
                  key={userCount}
                  className="animate-in zoom-in-90 w-[90px] text-center font-outfit text-[30px] font-bold text-primary-navy-dark duration-150 sm:w-[130px] sm:text-[44px]"
                >
                  {userCount}
                </span>
                <button
                  type="button"
                  aria-label="Increase user count"
                  onClick={() => adjustUsers(1)}
                  className="flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-secondary text-white transition-colors duration-200 hover:bg-secondary-teal-hover active:scale-95 sm:size-[44px]"
                >
                  <Plus size={18} />
                </button>
              </div>

              <div className="flex flex-col items-center gap-1 pt-2">
                <span className="font-manrope text-[13px] font-bold tracking-[0.077em] text-[#94A0AF] uppercase">
                  Total Users
                </span>
                <span className="font-manrope text-[13px] text-[#9AA6B4]">
                  Paid plans start from a minimum of {MIN_PAID_USERS} users.
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1 pt-6">
              <input
                type="range"
                min={MIN_USERS}
                max={MAX_USERS}
                value={userCount}
                onChange={(event) => setUserCount(Number(event.target.value))}
                className="w-full accent-secondary"
              />
              <div className="flex justify-between font-manrope text-[11.5px] text-[#A6B1BE]">
                <span>1</span>
                <span>{MAX_USERS}+</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 pt-7">
              <BillingCycleToggle
                value={billingCycle}
                onChange={setBillingCycle}
              />

              <span className="rounded-xl bg-[#E4F1EF] px-3 py-1 font-manrope text-[12.5px] font-bold text-secondary">
                Save up to {ANNUAL_DISCOUNT * 100}% annually
              </span>
              <span className="font-manrope text-[12px] text-muted-foreground">
                All prices shown in USD.
              </span>
            </div>
          </div>

          {/* Estimated plan */}
          <div className="flex flex-col gap-5">
            <div className="relative overflow-hidden rounded-[22px] bg-[linear-gradient(159deg,#1E3A5F_0%,#16293F_100%)] p-5 sm:p-[30px]">
              <span className="font-manrope text-[12px] font-bold tracking-[0.117em] text-white/55 uppercase">
                Your estimated plan
              </span>
              <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
                <span className="font-outfit text-[20px] font-bold text-white sm:text-[26px]">
                  {recommendedPlan.name}
                </span>
                <span className="font-manrope text-[14px] text-white/70">
                  · {userCount} Users
                </span>
              </div>
              <div className="mt-3 flex items-end gap-2">
                <span
                  key={`${recommendedPlan.id}-${estimatedTotal}`}
                  className="animate-in fade-in zoom-in-95 font-outfit text-[34px] leading-[34px] font-bold text-white duration-200 sm:text-[48px] sm:leading-[48px]"
                >
                  {estimatedTotal === null
                    ? "Custom"
                    : `$${estimatedTotal.toLocaleString()}`}
                </span>
                {estimatedTotal !== null && (
                  <span className="pb-1.5 font-manrope text-[15px] text-white/70">
                    / month
                  </span>
                )}
              </div>
              {estimatedTotal !== null &&
                billingCycle === "annually" &&
                estimatedMonthlyBase !== null && (
                  <p className="mt-2 font-manrope text-[13.5px] text-white/60">
                    ${(estimatedTotal * 12).toLocaleString()} billed annually ·
                    save {ANNUAL_DISCOUNT * 100}%
                  </p>
                )}
            </div>

            <div className="flex flex-col gap-3.5 rounded-[22px] border border-secondary bg-white p-5 shadow-[0px_4px_16px_0px_rgba(14,124,123,0.08)] sm:p-[26px]">
              <div>
                <span className="w-fit rounded-xl bg-[#E4F1EF] px-[11px] py-[5px] font-manrope text-[11.5px] font-bold tracking-[0.087em] text-secondary uppercase">
                  Select your residence type
                </span>
              </div>
              <h4 className="font-outfit text-[20px] font-bold text-primary-navy-dark">
                What type of care do you provide?
              </h4>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {RESIDENCE_TYPE_OPTIONS.map((type) => {
                  const checked = selectedResidenceTypes.includes(type);
                  return (
                    <label
                      key={type}
                      className={cn(
                        "flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 transition-colors",
                        checked
                          ? "border-secondary bg-secondary/5"
                          : "border-border bg-white",
                      )}
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(next) => {
                          setSelectedResidenceTypes((prev) =>
                            next
                              ? [...prev, type]
                              : prev.filter((value) => value !== type),
                          );
                        }}
                      />
                      <span className="font-manrope text-[13.5px] font-medium text-primary-navy-dark">
                        {type}
                      </span>
                    </label>
                  );
                })}
              </div>

              <Button
                render={
                  <Link
                    href={signupHref(
                      recommendedPlan.id,
                      userCount,
                      billingCycle,
                    )}
                  />
                }
                nativeButton={false}
                variant="secondary"
                className="w-full py-3.5"
              >
                Continue with {recommendedPlan.name}
              </Button>
            </div>
          </div>
        </div>

        {/* Static plan tiers */}
        <div className="flex flex-col items-center gap-6 pt-6">
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRICING_PLANS.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                userCount={userCount}
                billingCycle={billingCycle}
                monthlyTotal={calculateMonthlyTotal(
                  plan,
                  userCount,
                  billingCycle,
                )}
              />
            ))}
          </div>

          <p className="font-manrope text-[14px] text-muted-foreground">
            All plans include a 30-day free trial · No credit card required ·
            Cancel anytime
          </p>
        </div>
      </WidthContainer>
    </section>
  );
}
