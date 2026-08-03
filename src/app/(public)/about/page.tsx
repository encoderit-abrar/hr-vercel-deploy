import AboutHeroSection from "../components/aboutPage/AboutHeroSection";
import CtaSection from "../components/aboutPage/CtaSection";
import ImpactSection from "../components/aboutPage/ImpactSection";
import LeadershipSection from "../components/aboutPage/LeadershipSection";
import MissionVisionSection from "../components/aboutPage/MissionVisionSection";
import StorySection from "../components/aboutPage/StorySection";
import TestimonialsSection from "../components/aboutPage/TestimonialsSection";

export default function AboutPage() {
  return (
    <div className="">
      <AboutHeroSection />
      <StorySection />
      <MissionVisionSection />
      <LeadershipSection />
      <TestimonialsSection />
      <ImpactSection />
      <CtaSection />
    </div>
  );
}
