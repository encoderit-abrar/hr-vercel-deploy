"use client";

import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import PasswordField from "../form/PasswordField";
import PasswordStrengthMeter from "../form/PasswordStrengthMeter";
import { createAccount } from "./signupData";
import { useRequireSignupStep, useSignupFlow } from "./signupFlowContext";
import { passwordSchema, type PasswordFormValues } from "./signupSchemas";

export default function PasswordStepForm() {
  useRequireSignupStep("password");
  const router = useRouter();
  const { account, setAccountId } = useSignupFlow();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const password = watch("password");

  const onSubmit = async (values: PasswordFormValues) => {
    if (!account) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const { accountId } = await createAccount({
        ...account,
        password: values.password,
      });
      setAccountId(accountId);
      router.push("/signup/plan");
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-outfit text-[27px] font-extrabold tracking-[-0.0185em] text-primary-navy-dark">
          Create your password
        </h1>
        <p className="mt-1 font-manrope text-[14.5px] text-muted-foreground">
          Secure your MediFlow account with a strong password.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div>
          <PasswordField
            label="Password"
            required
            placeholder="Enter a password"
            error={errors.password?.message}
            {...register("password")}
          />
          <PasswordStrengthMeter password={password ?? ""} className="mt-3" />
        </div>

        <PasswordField
          label="Confirm Password"
          required
          placeholder="Re-enter password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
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
      </form>
    </div>
  );
}
