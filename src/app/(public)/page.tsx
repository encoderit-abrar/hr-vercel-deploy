import CtaSection from "./components/homePage/CtaSection";
import FeaturesOverviewSection from "./components/homePage/FeaturesOverviewSection";
import HeroSection from "./components/homePage/HeroSection";
import LogoStripSection from "./components/homePage/LogoStripSection";
import SafetyAlertsSection from "./components/homePage/SafetyAlertsSection";
import SplitOverviewSection from "./components/homePage/SplitOverviewSection";
import TestimonialsSection from "./components/homePage/TestimonialsSection";

export default function PublicHomePage() {
  return (
    <div className="">
      <HeroSection />
      <LogoStripSection />
      <FeaturesOverviewSection />
      <SplitOverviewSection />
      <SafetyAlertsSection />
      <TestimonialsSection />
      <CtaSection />
    </div>
  );
}
