import { cn } from "@/lib/utils";

interface MetricDisplayProps {
  value: string | number;
  label: string;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
}

export default function MetricDisplay({
  value,
  label,
  className,
  valueClassName,
  labelClassName,
}: MetricDisplayProps) {
  return (
    <div className={cn("flex flex-col items-start justify-center", className)}>
      <div
        className={cn(
          "text-[30px] font-outfit leading-none font-bold text-primary-navy-dark",
          valueClassName,
        )}
      >
        {value}
      </div>

      <div
        className={cn(
          "mt-4 text-[13px] font-medium text-[#5A6B80]",
          labelClassName,
        )}
      >
        {label}
      </div>
    </div>
  );
}
