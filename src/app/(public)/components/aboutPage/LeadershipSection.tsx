import WidthContainer from "@/components/shared/WidthContainer";
import SectionHeading from "../homePage/common/SectionHeading";
import TeamMemberCard from "./common/TeamMemberCard";

const team = [
  {
    initials: "EL",
    name: "Elena Marsh",
    role: "Co-founder & CEO",
    bio: "Former care home manager with 15 years on the floor.",
  },
  {
    initials: "JT",
    name: "James Tanaka",
    role: "Co-founder & CTO",
    bio: "Health-tech engineer, ex-lead at two clinical platforms.",
  },
  {
    initials: "PO",
    name: "Priya Okafor",
    role: "Chief Care Officer",
    bio: "Registered nurse leading our clinical safety standards.",
  },
  {
    initials: "MB",
    name: "Marcus Bell",
    role: "VP of Customer Success",
    bio: "Guides every provider from onboarding to outstanding.",
  },
];

export default function LeadershipSection() {
  return (
    <section className="py-14 lg:py-[88px]">
      <WidthContainer className="flex flex-col items-center gap-10 lg:gap-[52px]">
        <SectionHeading
          tag="Leadership"
          title="The people behind MediFlow"
          subtitle="A team that blends decades of frontline care experience with world-class product engineering."
          titleClassName="text-[28px] leading-[34px] sm:text-[34px] sm:leading-[40px] lg:text-[40px] lg:leading-[46px]"
          subtitleClassName="text-[16px] leading-[25.6px] sm:text-[18px] sm:leading-[28.8px]"
        />

        <div className="grid w-full grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <TeamMemberCard key={member.name} {...member} />
          ))}
        </div>
      </WidthContainer>
    </section>
  );
}
