import WidthContainer from "@/components/shared/WidthContainer";
import HeroSection from "./components/homePage/HeroSection";

export default function PublicHomePage() {
  return (
    <div className="">
      <HeroSection />
      <section>
        <WidthContainer>TRUSTED BY LEADING CARE ORGANISATIONS</WidthContainer>
      </section>
      <section>
        <WidthContainer>Our journey</WidthContainer>
      </section>
      <section>
        <WidthContainer>Why people choose us</WidthContainer>
      </section>
      <section>
        <WidthContainer>What we offer</WidthContainer>
      </section>
      <section>
        <WidthContainer>custmer review</WidthContainer>
      </section>
      <section>
        <WidthContainer>Ready to work with us?</WidthContainer>
      </section>
    </div>
  );
}
