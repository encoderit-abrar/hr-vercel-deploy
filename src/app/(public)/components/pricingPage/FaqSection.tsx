import Tags from "@/components/shared/Tags";
import WidthContainer from "@/components/shared/WidthContainer";

const faqs = [
  {
    question: "Is there really a free trial?",
    answer:
      "Yes — every plan starts with a full 30-day trial. No credit card required and no obligation to continue.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "Absolutely. Upgrade or downgrade at any time and we'll pro-rate the difference automatically.",
  },
  {
    question: "Is my data secure?",
    answer:
      "All data is encrypted in transit and at rest, with role-based access and full audit trails as standard.",
  },
  {
    question: "Do you help with onboarding?",
    answer:
      "Yes. Every provider gets guided setup, data import and training so you're live in days, not months.",
  },
];

export default function FaqSection() {
  return (
    <section className="py-14 lg:py-[132px]">
      <WidthContainer className="mx-auto flex max-w-[920px] flex-col items-center gap-5">
        <Tags
          variant="success"
          className="w-fit bg-[#E4F1EF] px-[15px] py-[7px] text-[11.5px] tracking-[0.13em] uppercase"
        >
          FAQ
        </Tags>
        <h2 className="text-center font-outfit text-[26px] leading-[32px] font-extrabold tracking-[-0.018em] text-primary sm:text-[30px] sm:leading-normal lg:text-[34px]">
          Questions, answered
        </h2>

        <div className="flex w-full flex-col gap-4 pt-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="flex flex-col gap-1.5 rounded-2xl border border-[#E9EDF2] bg-white px-[26px] py-[22px]"
            >
              <span className="font-outfit text-[15.5px] font-bold text-primary">
                {faq.question}
              </span>
              <p className="font-manrope text-[14px] leading-[22.4px] text-muted-foreground">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </WidthContainer>
    </section>
  );
}
