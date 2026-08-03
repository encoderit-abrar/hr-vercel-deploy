import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionHeadingProps {
  tag?: string;
  title: string;
  subtitle?: ReactNode;
  align?: "center" | "left";
  variant?: "light" | "dark";
  className?: string;
  tagClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

export default function SectionHeading({
  tag,
  title,
  subtitle,
  align = "center",
  variant = "light",
  className,
  tagClassName,
  titleClassName,
  subtitleClassName,
}: SectionHeadingProps) {
  const isDark = variant === "dark";
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-[14px]",
        isCentered ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {tag && (
        <Tags
          variant="success"
          className={cn(
            "px-[14px] py-[7px] text-[12.5px] tracking-[0.064em] uppercase",
            isDark && "bg-white/10 text-secondary-light",
            tagClassName,
          )}
        >
          {tag}
        </Tags>
      )}

      <h2
        className={cn(
          "font-outfit text-[40px] leading-[46px] font-semibold tracking-[-0.02em]",
          isDark ? "text-white" : "text-primary-navy-dark",
          titleClassName,
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <div
          className={cn(
            "max-w-[640px] font-manrope text-[18px] leading-[28.8px]",
            isDark ? "text-white/85" : "text-muted-foreground",
            subtitleClassName,
          )}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
}
