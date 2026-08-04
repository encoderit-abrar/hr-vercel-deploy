import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type TagVariant =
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
  success: "bg-[#E7F4F4] text-[#0E7C7B]",
  warning: "bg-[#FFF7E8] text-[#E9A23B]",
  danger: "bg-[#FDECEC] text-[#E55353]",
  info: "bg-[#EEF3F8] text-[#61758D]",
  neutral: "bg-[#F4F5F7] text-[#5A6B80]",
  purple: "bg-[#F1EAFE] text-[#7656D6]",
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
