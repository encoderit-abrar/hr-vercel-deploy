import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useId } from "react";
import type { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";

export interface CheckboxFieldProps extends CheckboxPrimitive.Root.Props {
  label: string;
  containerClassName?: string;
  labelClassName?: string;
}

export default function CheckboxField({
  label,
  id,
  containerClassName,
  labelClassName,
  className,
  ...checkboxProps
}: CheckboxFieldProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;

  return (
    <div className={cn("flex items-center gap-2.5", containerClassName)}>
      <Checkbox
        id={checkboxId}
        className={cn("border-border data-checked:bg-secondary data-checked:border-secondary", className)}
        {...checkboxProps}
      />
      <Label
        htmlFor={checkboxId}
        className={cn(
          "font-manrope text-[13.5px] font-normal text-muted-foreground",
          labelClassName,
        )}
      >
        {label}
      </Label>
    </div>
  );
}
