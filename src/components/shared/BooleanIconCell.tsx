import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";

type BooleanIconCellProps = {
  value: boolean;
  className?: string;
};

export default function BooleanIconCell({
  value,
  className,
}: BooleanIconCellProps) {
  return (
    <div className={cn("flex items-center justify-center", className)}>
      {value ? (
        <Check size={16} className="text-success" />
      ) : (
        <X size={16} className="text-muted-foreground" />
      )}
    </div>
  );
}
