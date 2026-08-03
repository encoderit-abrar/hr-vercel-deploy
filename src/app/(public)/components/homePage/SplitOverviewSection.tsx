import WidthContainer from "@/components/shared/WidthContainer";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import SectionHeading from "./common/SectionHeading";

const highlights = [
  {
    title: "Set up in days, not months.",
    rest: "Guided onboarding and data import get you live fast.",
  },
  {
    title: "Secure & compliant by design.",
    rest: "Encryption, audit trails and role-based access as standard.",
  },
  {
    title: "Support that actually answers.",
    rest: "Real care specialists, available whenever you need them.",
  },
];

const stats = [
  { value: "70%", label: "Less admin time per shift", offset: false },
  { value: "99.9%", label: "Platform uptime", offset: true },
  { value: "24/7", label: "Human support", offset: false },
  { value: "1M+", label: "Card notes logged", offset: true },
];

export default function SplitOverviewSection() {
  return (
    <section className="bg-[#F7F9FB] py-14 lg:py-[88px]">
      <WidthContainer className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col gap-[15px]">
          <SectionHeading
            align="left"
            tag="Why MediFlow"
            title="Built with carers, for carers"
            subtitle="We spent years on the floor with care teams to design a system that removes friction instead of adding it. The result is software that feels calm, clear and genuinely helpful."
            className="gap-[15px]"
            titleClassName="text-[28px] leading-[34px] sm:text-[34px] sm:leading-[40px] lg:text-[40px] lg:leading-[46px]"
            subtitleClassName="max-w-none text-[16px] leading-[25.6px] sm:text-[18px] sm:leading-[28.8px]"
          />

          <ul className="flex flex-col gap-4 py-3">
            {highlights.map((item) => (
              <li key={item.title} className="flex items-start gap-[13px]">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[11px] bg-[#E7F4F4] text-secondary">
                  <Check size={20} />
                </span>
                <p className="pt-2 font-manrope text-[16px] leading-[25.6px] text-primary-navy-dark">
                  <span className="font-bold">{item.title}</span>{" "}
                  {item.rest}
                </p>
              </li>
            ))}
          </ul>

          <Button variant="outline" className="w-fit px-[26px] py-3">
            About our mission
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-[18px]">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-2.5 rounded-5xl border border-border bg-white p-4 pb-8 shadow-[0px_1px_2px_0px_rgba(16,42,67,0.05)] sm:p-[30px] sm:pb-14 ${
                stat.offset ? "lg:mt-[26px]" : ""
              }`}
            >
              <span className="font-outfit text-[28px] leading-[28px] font-bold text-secondary sm:text-[44px] sm:leading-[44px]">
                {stat.value}
              </span>
              <span className="font-manrope text-[13px] font-semibold text-muted-foreground sm:text-[14.5px]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </WidthContainer>
    </section>
  );
}
