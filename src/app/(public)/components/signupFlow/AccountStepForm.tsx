"use client";

import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import FormField from "../form/FormField";
import PhoneNumberField from "../form/PhoneNumberField";
import SelectedPlanBar from "./common/SelectedPlanBar";
import { getPlanById, requestEmailVerification } from "./signupData";
import { useSignupFlow } from "./signupFlowContext";
import { accountSchema, type AccountFormValues } from "./signupSchemas";

export default function AccountStepForm() {
  const router = useRouter();
  const { plan, account, setAccount } = useSignupFlow();
  const selectedPlan = getPlanById(plan.planId);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AccountFormValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: account ?? {
      firstName: "",
      lastName: "",
      organizationName: "",
      workEmail: "",
      phoneNumber: "",
    },
  });

  const onSubmit = async (values: AccountFormValues) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      setAccount(values);
      await requestEmailVerification(values.workEmail);
      router.push("/signup/verify");
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <SelectedPlanBar plan={selectedPlan} />

      <div>
        <h1 className="font-outfit text-[27px] font-extrabold tracking-[-0.0185em] text-primary-navy-dark">
          Create your account
        </h1>
        <p className="mt-1 font-manrope text-[14.5px] text-muted-foreground">
          Let&apos;s get started with your MediFlow journey.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3.5">
          <FormField
            label="First Name"
            required
            placeholder="Jane"
            error={errors.firstName?.message}
            {...register("firstName")}
          />
          <FormField
            label="Last Name"
            required
            placeholder="Doe"
            error={errors.lastName?.message}
            {...register("lastName")}
          />
        </div>

        <FormField
          label="Organization Name"
          required
          placeholder="Oak Healthcare Center"
          error={errors.organizationName?.message}
          {...register("organizationName")}
        />

        <FormField
          label="Work Email"
          type="email"
          required
          placeholder="jane@oakhealthcare.com"
          error={errors.workEmail?.message}
          {...register("workEmail")}
        />

        <PhoneNumberField
          label="Phone Number"
          required
          placeholder="(555) 000-0000"
          error={errors.phoneNumber?.message}
          {...register("phoneNumber")}
        />

        {submitError && (
          <p className="font-manrope text-[13px] text-critical">{submitError}</p>
        )}

        <Button
          type="submit"
          variant="secondary"
          disabled={submitting}
          className="mt-1 h-[52px] w-full"
        >
          {submitting ? "Please wait…" : "Continue"}
        </Button>

        <p className="text-center font-manrope text-[12.5px] text-muted-foreground">
          By creating an account, you agree to our{" "}
          <Link href="#" className="font-semibold text-secondary">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="#" className="font-semibold text-secondary">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
