import Tags from "@/components/shared/Tags";
import WidthContainer from "@/components/shared/WidthContainer";
import CompareFeatureRow from "./common/CompareFeatureRow";
import { COMPARE_FEATURE_GROUPS, PRICING_PLANS } from "./pricingData";

export default function CompareTableSection() {
  const planIds = PRICING_PLANS.map((plan) => plan.id);

  return (
    <section className="bg-[#F6F8FA] py-12 lg:py-[76px]">
      <WidthContainer className="flex flex-col items-center gap-8 lg:gap-11">
        <div className="flex flex-col items-center gap-5">
          <Tags
            variant="success"
            className="w-fit bg-[#E4F1EF] px-[15px] py-[7px] text-[11.5px] tracking-[0.13em] uppercase"
          >
            Compare plans
          </Tags>
          <h2 className="text-center font-outfit text-[26px] leading-[32px] font-extrabold tracking-[-0.018em] text-primary sm:text-[30px] sm:leading-normal lg:text-[34px]">
            Every detail, side by side
          </h2>
        </div>

        <div className="flex w-full max-w-[1120px] flex-col gap-7">
          {COMPARE_FEATURE_GROUPS.map((group) => (
            <div
              key={group.id}
              className="w-full overflow-x-auto rounded-[18px] border border-[#E9EDF2] bg-white"
            >
              <div
                className="grid min-w-[720px] gap-3.5 border-b border-[#F1F4F7] px-[30px] py-[18px]"
                style={{
                  gridTemplateColumns: `minmax(0,2fr) repeat(${planIds.length}, minmax(0,1fr))`,
                }}
              >
                <span className="font-outfit text-[13px] font-bold text-primary">
                  {group.name}
                </span>
                {PRICING_PLANS.map((plan) => (
                  <span
                    key={plan.id}
                    className="text-center font-outfit text-[13px] font-bold text-primary"
                  >
                    {plan.name}
                  </span>
                ))}
              </div>

              <div className="min-w-[720px]">
                {group.services.map((service) => (
                  <CompareFeatureRow
                    key={service.id}
                    service={service}
                    planIds={planIds}
                    striped={service.id === "support"}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </WidthContainer>
    </section>
  );
}
