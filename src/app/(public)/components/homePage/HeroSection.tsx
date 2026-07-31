import Tags from "@/components/shared/Tags";
import WidthContainer from "@/components/shared/WidthContainer";
import { Button } from "@/components/ui/button";
import { ArrowRight, CircleCheck } from "lucide-react";

type HeroSectionProps = object;

export default function HeroSection({}: HeroSectionProps) {
  return (
    <section className="hero-gradient-bg py-20">
      <WidthContainer className="grid grid-cols-2 gap-14">
        {" "}
        <div className="space-y-[18px]">
          <Tags variant="success" icon={<CircleCheck size={15} />}>
            Trusted by 500+ care providers
          </Tags>{" "}
          <p className="font-outfit font-semibold text-[56px] text-primary-navy-dark leading-[58px]">
            Care management,{" "}
            <span className="bg-[linear-gradient(94.49deg,#0E7C7B_0%,#1E3A5F_100%)] bg-clip-text text-transparent">
              beautifully simplified.
            </span>
          </p>
          <p className="text-xl font-normal text-muted-foreground ">
            MediFlow Care brings scheduling, daily logs, medication, incidents
            and compliance into one calm, connected platform — so your team
            spends less time on paperwork and more time on people.
          </p>
          <div className="flex items-center gap-4">
            <Button variant={"secondary"} className="py-[11px] px-[26px]">
              Start now <ArrowRight />
            </Button>
            <Button variant={"outline"} className="py-[11px] px-[26px]">
              Learn more
            </Button>
          </div>
        </div>
        <div>Image</div>
      </WidthContainer>
    </section>
  );
}
