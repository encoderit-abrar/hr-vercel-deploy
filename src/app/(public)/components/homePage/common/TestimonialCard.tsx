import StarIcon from "@/components/icons/StarIcon";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  initials: string;
  rating?: number;
  className?: string;
}

export default function TestimonialCard({
  quote,
  name,
  role,
  initials,
  rating = 5,
  className,
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-3.5 rounded-5xl border border-border bg-white p-[30px] shadow-[0px_1px_2px_0px_rgba(16,42,67,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
        className,
      )}
    >
      <div className="flex items-center gap-0.5">
        {Array.from({ length: rating }).map((_, index) => (
          <StarIcon key={index} size={15} color="var(--rating-star)" />
        ))}
      </div>

      <p className="font-manrope text-[16px] leading-[26.4px] font-medium text-primary-navy-dark">
        “{quote}”
      </p>

      <div className="flex items-center gap-3 pt-2">
        <Avatar className="size-[46px] bg-[linear-gradient(135deg,var(--primary)_0%,var(--secondary)_100%)]">
          <AvatarFallback className="bg-transparent font-outfit text-[15px] font-semibold text-white">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="font-manrope text-[16px] leading-[25.6px] font-bold text-primary-navy-dark">
            {name}
          </span>
          <span className="font-manrope text-[13px] leading-[20.8px] text-muted-foreground">
            {role}
          </span>
        </div>
      </div>
    </div>
  );
}
