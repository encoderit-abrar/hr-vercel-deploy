import WidthContainer from "@/components/shared/WidthContainer";
import SectionHeading from "../homePage/common/SectionHeading";

export default function AboutHeroSection() {
  return (
    <section className="bg-[#F7F9FB] py-10 lg:py-14">
      <WidthContainer>
        <SectionHeading
          tag="About MediFlow"
          title="On a mission to give care back its time"
          subtitle="We build technology that lifts the administrative weight off care teams — so the humans doing the caring can focus on what only humans can do."
          titleClassName="text-[30px] leading-[36px] sm:text-[38px] sm:leading-[44px] lg:text-[46px] lg:leading-[52.9px]"
          subtitleClassName="text-[16px] leading-[25.6px] sm:text-[18px] sm:leading-[28.8px]"
        />
      </WidthContainer>
    </section>
  );
}
