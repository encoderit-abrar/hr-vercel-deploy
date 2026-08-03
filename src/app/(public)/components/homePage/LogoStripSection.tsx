import WidthContainer from "@/components/shared/WidthContainer";

const trustedCompanies = [
  "Northgate Care",
  "Willowbrook",
  "Cedar House",
  "BrightPath",
  "Harbour Health",
];

export default function LogoStripSection() {
  return (
    <section className="bg-[#F7F9FB] py-10 lg:pt-[55px] lg:pb-14">
      <WidthContainer className="flex flex-col gap-[26px]">
        <p className="text-center text-[13.5px] font-semibold tracking-[0.03em] text-muted-foreground">
          TRUSTED BY LEADING CARE ORGANISATIONS
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 opacity-60 lg:gap-x-11">
          {trustedCompanies.map((name) => (
            <span
              key={name}
              className="font-outfit text-[19px] leading-[30px] font-bold text-muted-foreground"
            >
              {name}
            </span>
          ))}
        </div>
      </WidthContainer>
    </section>
  );
}
