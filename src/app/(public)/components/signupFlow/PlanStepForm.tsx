"use client";

import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import FormField from "../form/FormField";
import BillingCycleToggle from "../pricingPage/common/BillingCycleToggle";
import { calculateMonthlyTotal } from "../pricingPage/pricingData";
import OrderSummaryCard from "./OrderSummaryCard";
import { getPlanById, submitSubscription } from "./signupData";
import { useRequireSignupStep, useSignupFlow } from "./signupFlowContext";
import { billingSchema, type BillingFormValues } from "./signupSchemas";

const FORM_ID = "plan-billing-form";

export default function PlanStepForm() {
  useRequireSignupStep("plan");
  const { plan, setPlan, accountId } = useSignupFlow();
  const selectedPlan = getPlanById(plan.planId);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BillingFormValues>({
    resolver: zodResolver(billingSchema),
    defaultValues: {
      cardNumber: "",
      expiry: "",
      cvv: "",
      companyName: "",
      billingAddress: "",
      city: "",
      state: "",
      country: "",
      postalCode: "",
    },
  });

  const monthlyTotal = calculateMonthlyTotal(
    selectedPlan,
    plan.userCount,
    plan.billingCycle,
  );

  const onSubmit = async (values: BillingFormValues) => {
    if (!accountId) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      await submitSubscription(accountId, plan, values);
      setSuccess(true);
    } catch {
      setSubmitError(
        "Something went wrong processing payment. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center gap-3 py-4 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-success-bg text-success">
          <CheckCircle2 size={28} />
        </span>
        <h1 className="font-outfit text-[24px] font-extrabold text-primary-navy-dark">
          You&apos;re all set!
        </h1>
        <p className="max-w-[340px] font-manrope text-[14.5px] leading-[23.2px] text-muted-foreground">
          Your free trial has started. Head over to log in and take MediFlow
          for a spin.
        </p>
        <Button
          render={<Link href="/login" />}
          nativeButton={false}
          variant="secondary"
          className="mt-2 h-[52px] w-full"
        >
          Go to Log In
        </Button>
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-[820px] flex-col gap-6 lg:flex-row lg:items-start">
      <div className="flex flex-1 flex-col gap-5">
        <div>
          <h1 className="font-outfit text-[27px] font-extrabold tracking-[-0.0185em] text-primary-navy-dark">
            Complete your subscription
          </h1>
          <p className="mt-1 font-manrope text-[14.5px] text-muted-foreground">
            Review your plan and securely complete payment.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 rounded-[14px] border border-[#CFE6E3] bg-[#F1F8F7] px-[18px] py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
          <div className="flex flex-col gap-0.5">
            <span className="font-outfit text-[15px] font-bold text-primary-navy-dark">
              {selectedPlan.name} Plan
            </span>
            <span className="font-manrope text-[12px] text-[#5A7A78]">
              {plan.userCount} Users ·{" "}
              {plan.billingCycle === "annually" ? "Annual" : "Monthly"} billing
            </span>
          </div>
          <Link
            href="/pricing"
            className="font-manrope text-[13px] font-bold text-secondary"
          >
            Change
          </Link>
        </div>

        <BillingCycleToggle
          value={plan.billingCycle}
          onChange={(cycle) => setPlan({ billingCycle: cycle })}
          className="w-fit"
        />

        <form id={FORM_ID} onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="font-manrope text-[13px] font-bold text-primary-navy-dark">
              Card Information
            </span>
            <div className="flex flex-col rounded-xl border border-border">
              <FormField
                placeholder="Card number"
                error={errors.cardNumber?.message}
                containerClassName="gap-0"
                inputClassName="h-[52px] rounded-b-none border-0 border-b border-border"
                {...register("cardNumber")}
              />
              <div className="grid grid-cols-2">
                <FormField
                  placeholder="MM / YY"
                  error={errors.expiry?.message}
                  containerClassName="gap-0"
                  inputClassName="h-[52px] rounded-none rounded-bl-xl border-0 border-r border-border"
                  {...register("expiry")}
                />
                <FormField
                  placeholder="CVV"
                  error={errors.cvv?.message}
                  containerClassName="gap-0"
                  inputClassName="h-[52px] rounded-none rounded-br-xl border-0"
                  {...register("cvv")}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-manrope text-[13px] font-bold text-primary-navy-dark">
              Billing Information
            </span>
            <FormField
              placeholder="Company name"
              error={errors.companyName?.message}
              {...register("companyName")}
            />
            <FormField
              placeholder="Billing address"
              error={errors.billingAddress?.message}
              {...register("billingAddress")}
            />
            <div className="grid grid-cols-2 gap-3">
              <FormField
                placeholder="City"
                error={errors.city?.message}
                {...register("city")}
              />
              <FormField
                placeholder="State"
                error={errors.state?.message}
                {...register("state")}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FormField
                placeholder="Country"
                error={errors.country?.message}
                {...register("country")}
              />
              <FormField
                placeholder="Postal code"
                error={errors.postalCode?.message}
                {...register("postalCode")}
              />
            </div>
          </div>

          {submitError && (
            <p className="font-manrope text-[13px] text-critical">{submitError}</p>
          )}
        </form>
      </div>

      <OrderSummaryCard
        plan={selectedPlan}
        userCount={plan.userCount}
        billingCycle={plan.billingCycle}
        monthlyTotal={monthlyTotal}
        formId={FORM_ID}
        submitting={submitting}
      />
    </div>
  );
}
