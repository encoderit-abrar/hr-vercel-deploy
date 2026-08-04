import { cn } from "@/lib/utils";

type IconBoxProps = {
  bgColor?: string;
  borderColor?: string | null;
  action?: () => void;
  size?: string;
  className?: string;
  children: React.ReactNode;
};

export default function IconBox({
  bgColor = "bg-white",
  borderColor = null,
  action,
  size,
  className,
  children,
}: IconBoxProps) {
  return (
    <div
      onClick={action}
      className={cn(
        "flex cursor-pointer items-center justify-center rounded-[11px]",
        size ? size : "p-[11px]",
        bgColor,
        borderColor && `border ${borderColor}`,
        className,
      )}
    >
      {children}
    </div>
  );
}
