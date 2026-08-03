import CompareTableSection from "../components/pricingPage/CompareTableSection";
import CtaSection from "../components/pricingPage/CtaSection";
import FaqSection from "../components/pricingPage/FaqSection";
import InteractivePricingSection from "../components/pricingPage/InteractivePricingSection";
import PricingHeroSection from "../components/pricingPage/PricingHeroSection";

export default function PricingPage() {
  return (
    <div className="">
      <PricingHeroSection />
      <InteractivePricingSection />
      <CompareTableSection />
      <FaqSection />
      <CtaSection />
    </div>
  );
}
