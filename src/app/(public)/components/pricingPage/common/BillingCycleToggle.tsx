import { cn } from "@/lib/utils";
import type { BillingCycle } from "../pricingData";

interface BillingCycleToggleProps {
  value: BillingCycle;
  onChange: (cycle: BillingCycle) => void;
  className?: string;
}

export default function BillingCycleToggle({
  value,
  onChange,
  className,
}: BillingCycleToggleProps) {
  return (
    <div
      className={cn(
        "flex items-stretch gap-0 rounded-[13px] border border-[#E1E7EE] bg-white p-[5px]",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange("monthly")}
        className={cn(
          "rounded-[9px] px-[18px] py-2 font-manrope text-[13.5px] font-bold text-muted-foreground transition-colors duration-200",
          value === "monthly" && "bg-secondary text-white",
        )}
      >
        Monthly
      </button>
      <button
        type="button"
        onClick={() => onChange("annually")}
        className={cn(
          "rounded-[9px] px-[18px] py-2 font-manrope text-[13.5px] font-bold text-muted-foreground transition-colors duration-200",
          value === "annually" && "bg-secondary text-white",
        )}
      >
        Annually
      </button>
    </div>
  );
}
