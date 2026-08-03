import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CtaBannerButton {
  label: string;
  variant?: "solid" | "outline";
  icon?: ReactNode;
  onClick?: () => void;
}

interface CtaBannerProps {
  heading: string;
  description: string;
  buttons: CtaBannerButton[];
  className?: string;
  gradientClassName?: string;
  headingClassName?: string;
  descriptionClassName?: string;
}

export default function CtaBanner({
  heading,
  description,
  buttons,
  className,
  gradientClassName,
  headingClassName,
  descriptionClassName,
}: CtaBannerProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3.5 rounded-[26px] px-[60px] py-[59px] text-center shadow-[0px_24px_60px_0px_rgba(16,42,67,0.14)]",
        gradientClassName ??
          "bg-[linear-gradient(174deg,var(--primary)_0%,var(--secondary)_100%)]",
        className,
      )}
    >
      <h2
        className={cn(
          "font-outfit text-[26px] font-semibold leading-[31px] tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[37px] lg:text-[38px] lg:leading-[43.7px]",
          headingClassName,
        )}
      >
        {heading}
      </h2>
      <p
        className={cn(
          "max-w-[560px] font-manrope text-[15px] leading-[23px] text-white/85 sm:text-[17px] sm:leading-[27.2px]",
          descriptionClassName,
        )}
      >
        {description}
      </p>
      <div className="flex flex-wrap justify-center gap-3.5 pt-2">
        {buttons.map((button) => (
          <button
            key={button.label}
            type="button"
            onClick={button.onClick}
            className={cn(
              "flex h-[50px] items-center justify-center gap-2 rounded-xl px-[26px] font-outfit text-[15px] font-semibold transition-all duration-200 active:scale-[0.98]",
              button.variant === "outline"
                ? "border border-white/50 text-white hover:bg-white/10"
                : "bg-white text-primary-navy-dark hover:bg-white/90",
            )}
          >
            {button.label}
            {button.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
