import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import type { CompareServiceRow } from "../pricingData";

interface CompareFeatureRowProps {
  service: CompareServiceRow;
  planIds: string[];
  className?: string;
  striped?: boolean;
}

function AvailabilityCell({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return (
      <span className="font-manrope text-[13.5px] text-muted-foreground">
        {value}
      </span>
    );
  }

  return value ? (
    <Check size={16} strokeWidth={3} className="text-secondary" />
  ) : (
    <span className="font-manrope text-[16px] text-disabled">—</span>
  );
}

export default function CompareFeatureRow({
  service,
  planIds,
  className,
  striped,
}: CompareFeatureRowProps) {
  return (
    <div
      className={cn(
        "grid items-center gap-3.5 border-b border-[#F1F4F7] px-[30px] py-[15px] transition-colors duration-150 last:border-b-0 hover:bg-[#FAFBFC]",
        striped && "bg-[#FAFBFC]",
        className,
      )}
      style={{
        gridTemplateColumns: `minmax(0,2fr) repeat(${planIds.length}, minmax(0,1fr))`,
      }}
    >
      <span className="font-manrope text-[14px] text-primary-navy-dark">
        {service.name}
      </span>

      {planIds.map((planId) => (
        <div key={planId} className="flex items-center justify-center">
          <AvailabilityCell value={service.availability[planId] ?? false} />
        </div>
      ))}
    </div>
  );
}
