import { cn } from "@/lib/utils";

interface TeamMemberCardProps {
  initials: string;
  name: string;
  role: string;
  bio: string;
  className?: string;
}

export default function TeamMemberCard({
  initials,
  name,
  role,
  bio,
  className,
}: TeamMemberCardProps) {
  return (
    <div
      className={cn(
        "group flex flex-col items-center gap-[7px] rounded-5xl border border-border bg-white px-[22px] py-[30px] shadow-[0px_1px_2px_0px_rgba(16,42,67,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
        className,
      )}
    >
      <div className="flex size-[88px] items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--primary)_0%,var(--secondary)_100%)] transition-transform duration-200 group-hover:scale-105">
        <span className="font-outfit text-[26px] leading-[41.6px] font-semibold text-white">
          {initials}
        </span>
      </div>

      <h3 className="pt-2 text-center font-outfit text-[18px] leading-[20.7px] font-semibold tracking-[-0.02em] text-primary-navy-dark">
        {name}
      </h3>

      <span className="text-center font-manrope text-[14px] leading-[22.4px] font-semibold text-secondary">
        {role}
      </span>

      <p className="text-center font-manrope text-[13.5px] leading-[21.6px] text-muted-foreground">
        {bio}
      </p>
    </div>
  );
}
