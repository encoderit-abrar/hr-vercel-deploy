import Tags from "@/components/shared/Tags";
import WidthContainer from "@/components/shared/WidthContainer";
import { Button } from "@/components/ui/button";
import { TrendingDown } from "lucide-react";

export default function PageHeroSection() {
  return (
    <section className="bg-[#F7F9FB] py-10 lg:py-14">
      <WidthContainer className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col gap-[15px]">
          <Tags
            variant="success"
            className="w-fit px-[14px] py-[7px] text-[12.5px] tracking-[0.064em] uppercase"
          >
            Platform features
          </Tags>

          <h1 className="font-outfit text-[30px] leading-[36px] font-semibold tracking-[-0.02em] text-primary-navy-dark sm:text-[38px] sm:leading-[44px] lg:text-[46px] lg:leading-[52.9px]">
            Every tool your{" "}
            <span className="bg-[linear-gradient(154deg,#0E7C7B_0%,#1E3A5F_100%)] bg-clip-text text-transparent">
              care team
            </span>{" "}
            needs
          </h1>

          <p className="font-manrope text-[16px] leading-[25.6px] text-muted-foreground sm:text-[18px] sm:leading-[28.8px]">
            Ten connected modules that work together seamlessly — no more
            juggling spreadsheets, binders and disconnected apps.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Button variant="secondary" className="px-[26px] py-3">
              Start free trial
            </Button>
            <Button variant="outline" className="px-[26px] py-3">
              Browse modules
            </Button>
          </div>
        </div>

        <div className="relative flex overflow-hidden rounded-2xl bg-[linear-gradient(143deg,#E7F4F4_0%,#DCEBEB_100%)] shadow-[0px_24px_60px_0px_rgba(16,42,67,0.14)]">
          <div className="flex h-[240px] w-full items-center justify-center text-muted-foreground sm:h-[320px] lg:h-[400px]">
            Image
          </div>

          <div className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-xl bg-white/94 px-[15px] py-[11px] shadow-[0px_10px_30px_0px_rgba(16,42,67,0.08)] backdrop-blur-[3px]">
            <span className="flex size-[34px] items-center justify-center rounded-[9px] bg-secondary">
              <TrendingDown size={18} className="text-white" />
            </span>
            <div className="flex flex-col">
              <span className="font-manrope text-[11px] font-semibold text-muted-foreground">
                Admin time
              </span>
              <span className="font-manrope text-[14px] font-bold text-primary-navy-dark">
                70% lower
              </span>
            </div>
          </div>
        </div>
      </WidthContainer>
    </section>
  );
}
