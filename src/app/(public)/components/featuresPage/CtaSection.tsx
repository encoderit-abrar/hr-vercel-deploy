import WidthContainer from "@/components/shared/WidthContainer";
import CtaBanner from "../homePage/common/CtaBanner";

export default function CtaSection() {
  return (
    <section className="py-14 lg:py-[88px]">
      <WidthContainer>
        <CtaBanner
          heading="See MediFlow in action"
          description="Start a free trial or book a personalised walkthrough with our care specialists."
          className="px-6 py-10 sm:px-10 sm:py-12 lg:px-[60px] lg:py-[59px]"
          buttons={[
            { label: "Start Now", variant: "solid" },
            { label: "Book a demo", variant: "outline" },
          ]}
        />
      </WidthContainer>
    </section>
  );
}
