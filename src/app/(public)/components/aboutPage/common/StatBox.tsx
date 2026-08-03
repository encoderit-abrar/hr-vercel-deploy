import { cn } from "@/lib/utils";

interface StatBoxProps {
  value: string;
  label: string;
  className?: string;
}

export default function StatBox({ value, label, className }: StatBoxProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-stretch gap-2 rounded-5xl border border-border bg-white p-3.5 shadow-[0px_1px_2px_0px_rgba(16,42,67,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:gap-2.5 sm:p-5",
        className,
      )}
    >
      <span className="text-center font-outfit text-[24px] leading-[24px] font-bold text-secondary sm:text-[32px] sm:leading-[32px]">
        {value}
      </span>
      <span className="text-center font-manrope text-[13px] font-semibold text-muted-foreground sm:text-[14.5px]">
        {label}
      </span>
    </div>
  );
}
