import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type TagVariant =
  | "cyan"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral"
  | "purple";

type TagSize = "sm" | "md";

type TagShape = "pill" | "rounded";

interface TagProps {
  children: ReactNode;
  variant?: TagVariant;
  size?: TagSize;
  shape?: TagShape;
  icon?: ReactNode;
  dot?: boolean;
  className?: string;
}

const shapes: Record<TagShape, string> = {
  pill: "rounded-full",
  rounded: "rounded-[6px]",
};

const variants = {
  cyan: "bg-[#E7F4F4] text-[#0E7C7B] dark:bg-[#12302f] dark:text-[#2dd4bf]",
  success: "bg-[#E9F5EE] text-[#3FA66D] dark:bg-[#132e1f] dark:text-[#4fb97d]",
  warning: "bg-[#FFF7E8] text-[#E9A23B] dark:bg-[#3b2d17] dark:text-[#f5b054]",
  danger: "bg-[#FBEAEA] text-[#D64545] dark:bg-[#3b1b1b] dark:text-[#e85d5d]",
  info: "bg-[#EEF3F8] text-[#61758D] dark:bg-[#1a2332] dark:text-[#8e9eaf]",
  neutral: "bg-[#F4F5F7] text-[#5A6B80] dark:bg-[#1a2332] dark:text-[#8e9eaf]",
  purple: "bg-[#F1EAFE] text-[#7656D6] dark:bg-[#241c3b] dark:text-[#9b85e0]",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
};

export default function Tags({
  children,
  variant = "neutral",
  size = "sm",
  shape = "pill",
  icon,
  dot = false,
  className,
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-bold",
        shapes[shape],
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {dot && <span className="h-2 w-2 rounded-full bg-current" />}

      {icon}

      {children}
    </span>
  );
}
