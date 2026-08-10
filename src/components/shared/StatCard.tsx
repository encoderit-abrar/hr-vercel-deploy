import Card from "@/components/shared/Card";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type StatCardTone = "default" | "success" | "danger";

type StatCardProps = {
  top?: ReactNode;
  value: string | number;
  valueClassName?: string;
  bottom?: ReactNode;
  tone?: StatCardTone;
  shadow?: boolean;
  padding?: string;
  className?: string;
  style?: React.CSSProperties;
};

export default function StatCard({
  top,
  value,
  valueClassName,
  bottom,
  tone = "default",
  shadow = true,
  padding = "p-5",
  className,
  style,
}: StatCardProps) {
  return (
    <Card
      tone={tone}
      shadow={shadow}
      padding={padding}
      className={cn("gap-3", className)}
      style={style}
    >
      {top}
      <p
        className={cn(
          "font-heading text-[28px] font-bold text-primary-navy-dark",
          valueClassName,
        )}
      >
        {value}
      </p>
      {bottom}
    </Card>
  );
}

type StatLabelProps = {
  children: ReactNode;
  uppercase?: boolean;
  className?: string;
};

export function StatLabel({ children, uppercase, className }: StatLabelProps) {
  return (
    <p
      className={cn(
        uppercase
          ? "text-[11px] font-semibold tracking-wide text-[#94A3B8] dark:text-muted-foreground uppercase"
          : "text-[13px] font-medium text-info",
        className,
      )}
    >
      {children}
    </p>
  );
}
