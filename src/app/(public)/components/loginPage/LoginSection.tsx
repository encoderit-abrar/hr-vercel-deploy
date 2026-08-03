import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import CheckboxField from "../form/CheckboxField";
import FormField from "../form/FormField";
import PasswordField from "../form/PasswordField";
import SectionHeading from "../homePage/common/SectionHeading";

const highlights = [
  "Real-time care board across every unit",
  "Bank-grade security & audit trails",
  "24/7 human support whenever you need it",
];

const socialProviders = [
  { id: "google", label: "Google", badge: "G" },
  { id: "microsoft", label: "Microsoft", badge: "M" },
];

export default function LoginSection() {
  return (
    <section>
      <div className="grid grid-cols-1 lg:min-h-[85vh] lg:grid-cols-[1.05fr_1fr]">
        {/* Brand panel */}
        <div className="hidden flex-col justify-center bg-[linear-gradient(157deg,#16293F_0%,#0B2033_100%)] px-[60px] py-16 lg:flex lg:pl-[150px]">
          <div className="max-w-[440px]">
            <SectionHeading
              align="left"
              variant="dark"
              tag="Welcome back"
              title="Care that flows, right where you left off."
              subtitle="Sign in to pick up your schedules, logs and reports — everything your team needs in one calm place."
              titleClassName="text-[38px] leading-[43.7px]"
              subtitleClassName="max-w-none text-white/78"
            />
          </div>

          <ul className="mt-8 flex max-w-[400px] flex-col gap-4">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckCircle2
                  size={22}
                  className="shrink-0 text-secondary-light"
                />
                <span className="font-manrope text-[16px] leading-[25.6px] text-white">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Form panel */}
        <div className="flex items-center justify-center bg-[#F7F9FB] px-4 py-10 sm:px-6 lg:py-14">
          <div className="w-full max-w-[440px]">
            <div className="flex flex-col gap-1.5 rounded-[20px] border border-border bg-white p-6 shadow-[0px_10px_30px_0px_rgba(16,42,67,0.08)] sm:p-10">
              <h1 className="font-outfit text-[24px] leading-[28px] font-semibold tracking-[-0.02em] text-primary-navy-dark sm:text-[28px] sm:leading-[32.2px]">
                Log in to MediFlow
              </h1>
              <p className="font-manrope text-[14.5px] text-muted-foreground">
                Enter your details to access your dashboard.
              </p>

              <form className="flex flex-col gap-[18px] pt-5">
                <FormField
                  label="Email address"
                  type="email"
                  placeholder="you@care.org"
                  required
                />

                <PasswordField
                  label="Password"
                  placeholder="••••••••"
                  required
                  labelAction={
                    <Link
                      href="#"
                      className="font-manrope text-[13px] font-semibold text-secondary"
                    >
                      Forgot password?
                    </Link>
                  }
                />

                <CheckboxField label="Keep me signed in on this device" />

                <Button
                  type="submit"
                  variant="secondary"
                  className="h-[54px] w-full"
                >
                  Log In
                </Button>
              </form>

              <div className="flex items-center gap-3.5 pt-4">
                <span className="h-px flex-1 bg-border" />
                <span className="font-manrope text-[13px] text-muted-foreground">
                  or continue with
                </span>
                <span className="h-px flex-1 bg-border" />
              </div>

              <div className="grid grid-cols-2 gap-2 pt-4 sm:gap-3">
                {socialProviders.map((provider) => (
                  <button
                    key={provider.id}
                    type="button"
                    className="flex h-12 items-center justify-center gap-1.5 rounded-xl border border-border bg-white font-manrope text-[13px] font-semibold text-primary-navy-dark transition-colors duration-200 hover:bg-muted sm:gap-2.5 sm:text-[14px]"
                  >
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#EEF1F5] text-[11px] font-bold text-primary-navy-dark">
                      {provider.badge}
                    </span>
                    {provider.label}
                  </button>
                ))}
              </div>

              <p className="pt-4 text-center font-manrope text-[14px] text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link href="/pricing" className="font-bold text-secondary">
                  Start now
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
