import WidthContainer from "@/components/shared/WidthContainer";
import CtaBanner from "../homePage/common/CtaBanner";

export default function CtaSection() {
  return (
    <section className="py-14 lg:py-[88px]">
      <WidthContainer>
        <CtaBanner
          heading="Join us in transforming care"
          description="Whether you run a single home or a national network, we'd love to help you deliver calmer, better care."
          className="px-6 py-10 sm:px-10 sm:py-12 lg:px-[60px] lg:py-[59px]"
          buttons={[
            { label: "Start Now", variant: "solid" },
            { label: "Contact Us", variant: "outline" },
          ]}
        />
      </WidthContainer>
    </section>
  );
}
