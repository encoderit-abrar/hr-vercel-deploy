import WidthContainer from "@/components/shared/WidthContainer";
import { Compass, Target } from "lucide-react";
import MissionVisionCard from "./common/MissionVisionCard";

export default function MissionVisionSection() {
  return (
    <section className="bg-[#F7F9FB] py-14 lg:py-[88px]">
      <WidthContainer className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
        <MissionVisionCard
          icon={<Target className="size-[26px]" />}
          title="Our Mission"
          description="To remove every unnecessary barrier between care teams and the people they serve — replacing admin, anxiety and guesswork with clarity and confidence."
        />
        <MissionVisionCard
          icon={<Compass className="size-[26px]" />}
          title="Our Vision"
          description="A world where every care provider, of every size, has access to technology that makes outstanding, compassionate care the easiest thing to deliver."
        />
      </WidthContainer>
    </section>
  );
}
