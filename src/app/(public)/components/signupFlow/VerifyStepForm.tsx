"use client";

import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { MailCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import OtpInputField from "../form/OtpInputField";
import { confirmVerificationCode, requestEmailVerification } from "./signupData";
import { useRequireSignupStep, useSignupFlow } from "./signupFlowContext";
import { verifySchema, type VerifyFormValues } from "./signupSchemas";

const RESEND_SECONDS = 35;

export default function VerifyStepForm() {
  useRequireSignupStep("verify");
  const router = useRouter();
  const { account, setEmailVerified } = useSignupFlow();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [resendIn, setResendIn] = useState(RESEND_SECONDS);
  const [resending, setResending] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyFormValues>({
    resolver: zodResolver(verifySchema),
    defaultValues: { code: "" },
  });

  useEffect(() => {
    if (resendIn <= 0) return;
    const timer = setInterval(() => {
      setResendIn((seconds) => Math.max(0, seconds - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendIn]);

  const onSubmit = async (values: VerifyFormValues) => {
    if (!account) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const { verified } = await confirmVerificationCode(
        account.workEmail,
        values.code,
      );
      if (!verified) {
        setSubmitError("That code didn't work. Please try again.");
        return;
      }
      setEmailVerified(true);
      router.push("/signup/password");
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (!account || resendIn > 0) return;
    setResending(true);
    try {
      await requestEmailVerification(account.workEmail);
      setResendIn(RESEND_SECONDS);
    } finally {
      setResending(false);
    }
  };

  const formattedTimer = `00:${resendIn.toString().padStart(2, "0")}`;

  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <span className="flex size-[60px] items-center justify-center rounded-2xl bg-[#EEF3F1] text-secondary">
        <MailCheck size={28} />
      </span>

      <div>
        <h1 className="font-outfit text-[27px] font-extrabold tracking-[-0.0185em] text-primary-navy-dark">
          Verify your email
        </h1>
        <p className="mt-1.5 max-w-[340px] font-manrope text-[14.5px] leading-[23.2px] text-muted-foreground">
          We&apos;ve sent a verification code to{" "}
          <span className="font-bold text-primary-navy-dark">
            {account?.workEmail}
          </span>
          . Please enter the code below.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full flex-col items-center gap-4"
      >
        <Controller
          control={control}
          name="code"
          render={({ field }) => (
            <OtpInputField
              length={6}
              value={field.value}
              onChange={field.onChange}
              autoFocus
            />
          )}
        />

        {errors.code && (
          <p className="font-manrope text-[13px] text-critical">
            {errors.code.message}
          </p>
        )}
        {submitError && (
          <p className="font-manrope text-[13px] text-critical">{submitError}</p>
        )}

        <Button
          type="submit"
          variant="secondary"
          disabled={submitting}
          className="h-[52px] w-full"
        >
          {submitting ? "Verifying…" : "Confirm"}
        </Button>

        <p className="font-manrope text-[13px] text-muted-foreground">
          {resendIn > 0 ? (
            `Resend available in ${formattedTimer}`
          ) : (
            <button
              type="button"
              onClick={handleResend}
              disabled={resending}
              className="font-semibold text-secondary"
            >
              {resending ? "Sending…" : "Resend code"}
            </button>
          )}
        </p>

        <p className="max-w-[340px] font-manrope text-[13px] leading-[20.8px] text-muted-foreground">
          Didn&apos;t receive the email? Check your spam folder or request a
          new code.
        </p>
      </form>
    </div>
  );
}
