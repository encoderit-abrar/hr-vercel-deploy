import { useId, type ReactNode } from "react";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export interface SwitchFieldProps {
  label: ReactNode;
  description?: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  name?: string;
  id?: string;
  containerClassName?: string;
  labelClassName?: string;
}

export default function SwitchField({
  label,
  description,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  name,
  id,
  containerClassName,
  labelClassName,
}: SwitchFieldProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4",
        disabled && "opacity-50",
        containerClassName,
      )}
    >
      <div className="flex flex-col gap-0.5">
        <Label
          htmlFor={switchId}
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
      <Switch
        id={switchId}
        name={name}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
      />
    </div>
  );
}
