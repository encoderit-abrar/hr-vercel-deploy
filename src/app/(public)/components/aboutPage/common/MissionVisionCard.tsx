import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface MissionVisionCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}

export default function MissionVisionCard({
  icon,
  title,
  description,
  className,
}: MissionVisionCardProps) {
  return (
    <div
      className={cn(
        "group flex flex-col gap-[7px] rounded-5xl border border-border bg-white p-6 shadow-[0px_1px_2px_0px_rgba(16,42,67,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-[38px]",
        className,
      )}
    >
      <div className="flex size-[54px] items-center justify-center rounded-[14px] bg-[#E7F4F4] text-secondary transition-transform duration-200 group-hover:scale-105">
        {icon}
      </div>
      <h3 className="pt-3 font-outfit text-[20px] leading-[24px] font-semibold tracking-[-0.02em] text-primary-navy-dark sm:text-[24px] sm:leading-[27.6px]">
        {title}
      </h3>
      <p className="font-manrope text-[16px] leading-[25.6px] text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
