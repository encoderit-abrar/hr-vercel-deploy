import WidthContainer from "@/components/shared/WidthContainer";
import SectionHeading from "../homePage/common/SectionHeading";

const stats = [
  { value: "10", label: "Connected modules" },
  { value: "70%", label: "Less admin time" },
  { value: "256-bit", label: "Data encryption" },
  { value: "24/7", label: "Expert support" },
];

export default function HighlightBandSection() {
  return (
    <section className="bg-[linear-gradient(175deg,#16293F_0%,#0B2033_100%)] py-14 lg:py-[88px]">
      <WidthContainer className="flex flex-col items-center gap-10 lg:gap-[52px]">
        <SectionHeading
          variant="dark"
          tag="Built for real care"
          title="Designed around the way you actually work"
          titleClassName="text-[28px] leading-[34px] sm:text-[34px] sm:leading-[40px] lg:text-[40px] lg:leading-[46px]"
        />

        <div className="flex w-full flex-wrap justify-center gap-[22px]">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-1 basis-[140px] flex-col items-center gap-2.5 py-[30px] text-center"
            >
              <span className="font-outfit text-[30px] leading-[30px] font-bold text-teal-bright sm:text-[44px] sm:leading-[44px]">
                {stat.value}
              </span>
              <span className="font-manrope text-[13px] font-semibold text-white/72 sm:text-[14.5px]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </WidthContainer>
    </section>
  );
}
