import WidthContainer from "@/components/shared/WidthContainer";
import SectionHeading from "../homePage/common/SectionHeading";

const stats = [
  { value: "1.2M", label: "Hours of admin saved" },
  { value: "42%", label: "Fewer medication errors" },
  { value: "98%", label: "Inspection pass rate" },
  { value: "4.9/5", label: "Staff satisfaction" },
];

export default function ImpactSection() {
  return (
    <section className="bg-[linear-gradient(175deg,#16293F_0%,#0B2033_100%)] py-14 lg:py-[88px]">
      <WidthContainer className="flex flex-col items-center gap-10 lg:gap-[52px]">
        <SectionHeading
          variant="dark"
          tag="Healthcare impact"
          title="Measurable outcomes that matter"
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
