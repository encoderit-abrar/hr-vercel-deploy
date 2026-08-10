import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type CardTone = "default" | "success" | "danger";

type CardProps = {
  children: ReactNode;
  tone?: CardTone;
  shadow?: boolean;
  padding?: string;
  className?: string;
  style?: React.CSSProperties;
};

const toneStyles: Record<CardTone, string> = {
  default: "bg-card border-c-eee",
  success: "bg-[#F1FAF6] dark:bg-[#132e1f] border-[#CDE9DA] dark:border-[#1f4a33]",
  danger: "bg-card border-[#F2DDDD] dark:border-[#4a2323]",
};

export default function Card({
  children,
  tone = "default",
  shadow = true,
  padding = "p-5",
  className,
  style,
}: CardProps) {
  return (
    <div
      style={style}
      className={cn(
        "flex flex-col rounded-[10px] border",
        toneStyles[tone],
        shadow && "shadow-[0px_1px_2px_0px_rgba(16,42,67,0.04)]",
        padding,
        className,
      )}
    >
      {children}
    </div>
  );
}
