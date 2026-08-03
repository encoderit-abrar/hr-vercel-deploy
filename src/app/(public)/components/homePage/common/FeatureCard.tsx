import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
  className,
}: FeatureCardProps) {
  return (
    <div
      className={cn(
        "group flex flex-col gap-2 rounded-5xl border border-border bg-white p-7 shadow-[0px_1px_2px_0px_rgba(16,42,67,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
        className,
      )}
    >
      <div className="flex size-[54px] items-center justify-center rounded-[14px] bg-[#E7F4F4] text-secondary transition-transform duration-200 group-hover:scale-105">
        {icon}
      </div>
      <h3 className="pt-[9px] font-outfit text-[19px] leading-[21.85px] font-semibold tracking-[-0.02em] text-primary-navy-dark">
        {title}
      </h3>
      <p className="text-[14.5px] leading-[23.2px] text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
