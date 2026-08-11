import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

export default function CheckboxCard({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-2.5 rounded-[13px] border p-3.5 transition-colors",
        checked ? "border-secondary/30 bg-secondary/5" : "border-border bg-card",
      )}
    >
      <Checkbox checked={checked} onCheckedChange={onCheckedChange} />
      <span className="font-outfit text-[13.5px] font-medium text-foreground">
        {label}
      </span>
    </label>
  );
}
