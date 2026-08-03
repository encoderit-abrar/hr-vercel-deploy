import WidthContainer from "@/components/shared/WidthContainer";
import { Button } from "@/components/ui/button";
import SectionHeading from "../homePage/common/SectionHeading";
import StatBox from "./common/StatBox";

const stats = [
  { value: "2018", label: "Founded" },
  { value: "500+", label: "Care providers" },
  { value: "40k", label: "Staff supported" },
  { value: "9", label: "Countries" },
];

export default function StorySection() {
  return (
    <section className="py-14 lg:py-[88px]">
      <WidthContainer className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col gap-[13px]">
          <SectionHeading
            align="left"
            tag="Our story"
            title="Founded by carers and technologists"
            titleClassName="text-[26px] leading-[32px] sm:text-[30px] sm:leading-[36px] lg:text-[36px] lg:leading-[41.4px]"
            subtitle={
              <div className="flex flex-col gap-4">
                <p>
                  MediFlow began in 2018 when a care home manager and a
                  software engineer met and realised the same thing:
                  brilliant care was being buried under broken paperwork.
                  Nurses were spending hours on forms instead of people.
                </p>
                <p>
                  So we set out to build the platform we wished existed —
                  calm, connected and genuinely designed around the
                  realities of the care floor. Today, MediFlow supports
                  hundreds of providers across residential, domiciliary and
                  supported-living services.
                </p>
              </div>
            }
            subtitleClassName="max-w-none text-[14.5px] leading-[23px] sm:text-[16px] sm:leading-[25.6px]"
          />

          <Button variant="default" className="w-fit px-[26px] py-3">
            Work with us
          </Button>
        </div>

        <div className="flex flex-col gap-3.5">
          <div className="flex h-[200px] items-center justify-center rounded-2xl bg-[linear-gradient(143deg,#E7F4F4_0%,#DCEBEB_100%)] text-muted-foreground shadow-[0px_24px_60px_0px_rgba(16,42,67,0.14)] sm:h-[240px] lg:h-[300px]">
            Image
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
            {stats.map((stat) => (
              <StatBox key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </WidthContainer>
    </section>
  );
}
