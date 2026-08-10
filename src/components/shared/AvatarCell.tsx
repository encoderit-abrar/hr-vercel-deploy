import { cn } from "@/lib/utils";

type AvatarCellProps = {
  initials: string;
  title: string;
  subtitle?: string;
  avatarBg?: string;
  avatarColor?: string;
  size?: string;
  className?: string;
};

export default function AvatarCell({
  initials,
  title,
  subtitle,
  avatarBg = "bg-[#EAF0FE] dark:bg-[#1e2340]",
  avatarColor = "text-[#8E88B1] dark:text-[#a89adb]",
  size = "size-[34px]",
  className,
}: AvatarCellProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-md text-xs font-semibold",
          size,
          avatarBg,
          avatarColor,
        )}
      >
        {initials}
      </div>
      <div className="flex flex-col">
        <span className="font-semibold text-primary-navy-dark">{title}</span>
        {subtitle && <span className="text-xs text-info">{subtitle}</span>}
      </div>
    </div>
  );
}
