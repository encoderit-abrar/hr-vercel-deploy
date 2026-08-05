import { useId, type ReactNode } from "react";
import type { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface CheckboxFieldProps extends CheckboxPrimitive.Root.Props {
  label: ReactNode;
  description?: ReactNode;
  containerClassName?: string;
  labelClassName?: string;
}

export default function CheckboxField({
  label,
  description,
  id,
  containerClassName,
  labelClassName,
  className,
  ...checkboxProps
}: CheckboxFieldProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;

  return (
    <div className={cn("flex items-start gap-2.5", containerClassName)}>
      <Checkbox
        id={checkboxId}
        className={cn("mt-0.5", className)}
        {...checkboxProps}
      />
      <div className="flex flex-col gap-0.5">
        <Label
          htmlFor={checkboxId}
          className={cn(
            "font-outfit text-[13.5px] font-medium text-foreground",
            labelClassName,
          )}
        >
          {label}
        </Label>
        {description && (
          <span className="font-outfit text-[12.5px] text-muted-foreground">
            {description}
          </span>
        )}
      </div>
    </div>
  );
}
