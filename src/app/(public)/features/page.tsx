import CtaSection from "../components/featuresPage/CtaSection";
import FeatureGridSection from "../components/featuresPage/FeatureGridSection";
import HighlightBandSection from "../components/featuresPage/HighlightBandSection";
import MonitoringShowcaseSection from "../components/featuresPage/MonitoringShowcaseSection";
import PageHeroSection from "../components/featuresPage/PageHeroSection";

export default function FeaturesPage() {
  return (
    <div className="">
      <PageHeroSection />
      <FeatureGridSection />
      <MonitoringShowcaseSection />
      <HighlightBandSection />
      <CtaSection />
    </div>
  );
}
