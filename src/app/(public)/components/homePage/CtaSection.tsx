import WidthContainer from "@/components/shared/WidthContainer";
import CtaBanner from "./common/CtaBanner";

export default function CtaSection() {
  return (
    <section className="py-14 lg:py-[88px]">
      <WidthContainer>
        <CtaBanner
          heading="Ready to give your team calmer days?"
          description="Join hundreds of care providers who've replaced paperwork and guesswork with one clear platform."
          className="px-6 py-10 sm:px-10 sm:py-12 lg:px-[60px] lg:py-[59px]"
          buttons={[
            { label: "Start Now", variant: "solid" },
            { label: "Talk to Sales", variant: "outline" },
          ]}
        />
      </WidthContainer>
    </section>
  );
}
