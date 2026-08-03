import WidthContainer from "@/components/shared/WidthContainer";
import SectionHeading from "../homePage/common/SectionHeading";

export default function ContactHeroSection() {
  return (
    <section className="bg-[#F7F9FB] py-10 lg:py-14">
      <WidthContainer>
        <SectionHeading
          tag="Contact us"
          title="We'd love to hear from you"
          subtitle="Questions, demos or support — our care specialists usually reply within one business day."
          titleClassName="text-[30px] leading-[36px] sm:text-[38px] sm:leading-[44px] lg:text-[46px] lg:leading-[52.9px]"
          subtitleClassName="text-[16px] leading-[25.6px] sm:text-[18px] sm:leading-[28.8px]"
        />
      </WidthContainer>
    </section>
  );
}
