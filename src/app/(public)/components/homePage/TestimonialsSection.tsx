import WidthContainer from "@/components/shared/WidthContainer";
import SectionHeading from "./common/SectionHeading";
import TestimonialCard from "./common/TestimonialCard";

const testimonials = [
  {
    quote:
      "MediFlow cut our handover time in half. Our staff finally trust that the record in front of them is complete and up to date.",
    name: "Sarah Reynolds",
    role: "Registered Manager, Cedar House",
    initials: "SR",
  },
  {
    quote:
      "Our last inspection was the smoothest we've ever had. Every report the inspector asked for was two clicks away.",
    name: "David Kwan",
    role: "Director, Harbour Health",
    initials: "DK",
  },
  {
    quote:
      "The medication module gives me real peace of mind. Errors are down and the team feels supported, not policed.",
    name: "Aisha Nawaz",
    role: "Senior Nurse, BrightPath",
    initials: "AN",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-14 lg:py-[88px]">
      <WidthContainer className="flex flex-col items-center gap-10 lg:gap-[52px]">
        <SectionHeading
          tag="Loved by care teams"
          title="What our customers say"
          titleClassName="text-[28px] leading-[34px] sm:text-[34px] sm:leading-[40px] lg:text-[40px] lg:leading-[46px]"
        />

        <div className="grid w-full grid-cols-1 gap-[22px] md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </WidthContainer>
    </section>
  );
}
