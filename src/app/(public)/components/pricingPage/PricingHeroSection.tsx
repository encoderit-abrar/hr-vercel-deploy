import Tags from "@/components/shared/Tags";
import WidthContainer from "@/components/shared/WidthContainer";

export default function PricingHeroSection() {
  return (
    <section className="bg-[#F6F8FA] py-10 lg:py-16">
      <WidthContainer className="flex flex-col items-center gap-4">
        <Tags
          variant="success"
          className="w-fit bg-[#E4F1EF] px-[15px] py-[7px] text-[11.5px] tracking-[0.13em] uppercase"
        >
          Pricing
        </Tags>

        <h1 className="text-center font-outfit text-[30px] leading-[36px] font-extrabold tracking-[-0.022em] text-primary sm:text-[38px] sm:leading-[44px] lg:text-[46px] lg:leading-[52px]">
          Simple, transparent pricing
        </h1>

        <p className="max-w-[620px] text-center font-manrope text-[15px] leading-[23px] text-muted-foreground sm:text-[16.5px] sm:leading-[26.4px]">
          Choose the plan that fits your service today and scale up whenever
          you&apos;re ready. No hidden fees, cancel anytime.
        </p>
      </WidthContainer>
    </section>
  );
}
