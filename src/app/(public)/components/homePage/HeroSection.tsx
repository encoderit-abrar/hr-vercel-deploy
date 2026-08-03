import HalfStarIcon from "@/components/icons/HalfStarIcon";
import StarIcon from "@/components/icons/StarIcon";
import Tags from "@/components/shared/Tags";
import WidthContainer from "@/components/shared/WidthContainer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AvatarStack } from "@/components/ui/avatar-stack";
import { Button } from "@/components/ui/button";
import { ArrowRight, CircleCheck } from "lucide-react";
import MetricDisplay from "./common/metric-display";

type HeroSectionProps = object;

export default function HeroSection({}: HeroSectionProps) {
  return (
    <section className="hero-gradient-bg py-12 lg:py-20">
      <WidthContainer className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
        {" "}
        <div className="space-y-[18px]">
          <Tags
            variant="success"
            icon={<CircleCheck size={15} />}
            className="text-[13px] uppercase"
          >
            Trusted by 500+ care providers
          </Tags>{" "}
          <p className="font-outfit font-semibold text-[34px] leading-[38px] text-primary-navy-dark sm:text-[44px] sm:leading-[46px] lg:text-[56px] lg:leading-[58px]">
            Care management,{" "}
            <span className="bg-[linear-gradient(94.49deg,#0E7C7B_0%,#1E3A5F_100%)] bg-clip-text text-transparent">
              beautifully simplified.
            </span>
          </p>
          <p className="text-base font-normal text-muted-foreground sm:text-xl">
            MediFlow Care brings scheduling, daily logs, medication, incidents
            and compliance into one calm, connected platform — so your team
            spends less time on paperwork and more time on people.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-[15px]">
            <Button variant={"secondary"} className="py-3 px-[26px]">
              Start now <ArrowRight />
            </Button>
            <Button variant={"outline"} className="py-3 px-[26px]">
              Learn more
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-4 my-[18px]">
            <AvatarStack max={3} avatarSize={40}>
              <Avatar className="size-[46px] bg-[linear-gradient(135deg,var(--primary)_0%,var(--secondary)_100%)]">
                <AvatarImage src="/avatars/alice.jpg" alt="Alice" />
                <AvatarFallback className="bg-transparent font-outfit text-[15px] font-semibold text-white">
                  AL
                </AvatarFallback>
              </Avatar>

              <Avatar className="size-[46px] bg-[linear-gradient(135deg,var(--primary)_0%,var(--secondary)_100%)]">
                <AvatarImage src="/avatars/bob.jpg" alt="Bob" />
                <AvatarFallback className="bg-transparent font-outfit text-[15px] font-semibold text-white">
                  BO
                </AvatarFallback>
              </Avatar>

              <Avatar className="size-[46px] bg-[linear-gradient(135deg,var(--primary)_0%,var(--secondary)_100%)]">
                <AvatarImage src="/avatars/carol.jpg" alt="Carol" />
                <AvatarFallback className="bg-transparent font-outfit text-[15px] font-semibold text-white">
                  CA
                </AvatarFallback>
              </Avatar>

              <Avatar className="size-[46px] bg-[linear-gradient(135deg,var(--primary)_0%,var(--secondary)_100%)]">
                <AvatarImage src="/avatars/david.jpg" alt="David" />
                <AvatarFallback className="bg-transparent font-outfit text-[15px] font-semibold text-white">
                  DA
                </AvatarFallback>
              </Avatar>

              <Avatar className="size-[46px] bg-[linear-gradient(135deg,var(--primary)_0%,var(--secondary)_100%)]">
                <AvatarImage src="/avatars/emily.jpg" alt="Emily" />
                <AvatarFallback className="bg-transparent font-outfit text-[15px] font-semibold text-white">
                  EM
                </AvatarFallback>
              </Avatar>
            </AvatarStack>
            <div className="flex items-center gap-1">
              <StarIcon />
              <HalfStarIcon />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-[25px]">
            <MetricDisplay value="98%" label="Compliance rate" />
            <MetricDisplay value="12k+" label="Care staff onboarded" />
            <MetricDisplay value="4.5/5" label="Average rating" />
          </div>
        </div>
        <div className="flex min-h-[220px] items-center justify-center text-muted-foreground sm:min-h-[320px] lg:min-h-0">
          Image
        </div>
      </WidthContainer>
    </section>
  );
}
