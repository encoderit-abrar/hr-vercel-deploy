"use client";

import SignupShell from "@/app/(public)/components/signupFlow/common/SignupShell";
import type { BillingCycle, SignupStepId } from "@/app/(public)/components/signupFlow/signupData";
import { SignupFlowProvider } from "@/app/(public)/components/signupFlow/signupFlowContext";
import { usePathname, useSearchParams } from "next/navigation";
import { ReactNode, Suspense } from "react";

function resolveStep(pathname: string): SignupStepId {
  if (pathname.includes("/verify")) return "verify";
  if (pathname.includes("/password")) return "password";
  if (pathname.includes("/plan")) return "plan";
  return "account";
}

function SignupLayoutInner({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const step = resolveStep(pathname);

  const planId = searchParams.get("plan");
  const usersParam = Number(searchParams.get("users"));
  const cycleParam = searchParams.get("cycle");

  const initialPlan: Partial<{
    planId: string;
    userCount: number;
    billingCycle: BillingCycle;
  }> = {
    ...(planId ? { planId } : {}),
    ...(Number.isFinite(usersParam) && usersParam > 0
      ? { userCount: usersParam }
      : {}),
    ...(cycleParam === "monthly" || cycleParam === "annually"
      ? { billingCycle: cycleParam }
      : {}),
  };

  return (
    <SignupFlowProvider initialPlan={initialPlan}>
      <SignupShell currentStep={step} wide={step === "plan"}>
        {children}
      </SignupShell>
    </SignupFlowProvider>
  );
}

export default function SignupLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <SignupLayoutInner>{children}</SignupLayoutInner>
    </Suspense>
  );
}
