import { Button } from "@/components/ui/button";
import { HeartPulse } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { SignupStepId } from "../signupData";
import StepIndicator from "./StepIndicator";

interface SignupShellProps {
  currentStep: SignupStepId;
  children: ReactNode;
  /** Widen the form panel's content column for steps with more fields (e.g. Plan) */
  wide?: boolean;
}

export default function SignupShell({
  currentStep,
  children,
  wide,
}: SignupShellProps) {
  return (
    <section className="bg-[#F6F8FA] px-4 py-6 lg:px-9 lg:py-9">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 min-h-[calc(100vh-77px-48px)] lg:min-h-[calc(100vh-77px-72px)] lg:grid-cols-[1fr_1.15fr]">
        {/* Brand panel */}
        <div className="relative hidden flex-col overflow-hidden rounded-[26px] bg-[linear-gradient(132deg,#16293F_0%,#1E3A5F_44%,#0E7C7B_93%,#159B7A_100%)] p-11 lg:flex">
          <div className="pointer-events-none absolute top-[-60px] right-[-80px] size-[280px] rounded-full bg-secondary-light/20 blur-2xl" />

          <Link href="/" className="relative font-outfit text-[19px] font-extrabold tracking-[-0.021em] text-white">
            MediFlow
          </Link>

          <div className="relative mt-auto flex flex-col gap-4">
            <span className="flex size-11 items-center justify-center rounded-xl bg-white/12">
              <HeartPulse size={22} className="text-white" />
            </span>
            <div>
              <h2 className="font-outfit text-[38px] leading-[43.2px] font-extrabold tracking-[-0.025em] text-white">
                Welcome to
                <br />
                MediFlow Care
              </h2>
              <p className="mt-3 font-manrope text-[17px] font-semibold text-white">
                Empowering caregivers every day.
              </p>
              <p className="mt-2 max-w-[400px] font-manrope text-[15px] leading-[24.75px] text-white/72">
                Together, we ensure every individual in your care feels seen,
                valued, and truly at home.
              </p>
            </div>

            <StepIndicator currentStep={currentStep} className="mt-3" />
          </div>
        </div>

        {/* Form panel */}
        <div className="relative flex flex-col rounded-[26px] bg-white p-6 shadow-[0px_20px_50px_-30px_rgba(16,41,63,0.35)] lg:p-10">
          <div className="flex justify-end">
            <p className="font-manrope text-[13.5px] text-muted-foreground">
              Already have an account?{" "}
              <Button
                render={<Link href="/login" />}
                nativeButton={false}
                variant="link"
                className="h-auto p-0 font-bold text-secondary"
              >
                Sign in
              </Button>
            </p>
          </div>

          <StepIndicator
            currentStep={currentStep}
            variant="light"
            className="mt-4 lg:hidden"
          />

          <div className="flex flex-1 items-center justify-center py-6">
            <div className={`w-full ${wide ? "max-w-[820px]" : "max-w-[420px]"}`}>
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
