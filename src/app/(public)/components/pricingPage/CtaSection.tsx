import WidthContainer from "@/components/shared/WidthContainer";
import CtaBanner from "../homePage/common/CtaBanner";

export default function CtaSection() {
  return (
    <section className="py-14 lg:py-[88px]">
      <WidthContainer>
        <CtaBanner
          heading="Start your free trial today"
          description="Set up in minutes and see the difference calmer care software makes."
          gradientClassName="bg-[linear-gradient(156deg,#16293F_0%,#1E3A5F_60%,#0E7C7B_100%)]"
          className="rounded-[24px] px-6 py-10 sm:px-10 sm:py-16"
          buttons={[
            { label: "Sign Up", variant: "solid" },
            { label: "Contact Sales", variant: "outline" },
          ]}
        />
      </WidthContainer>
    </section>
  );
}
