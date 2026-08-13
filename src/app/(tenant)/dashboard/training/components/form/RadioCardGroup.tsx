import { Check } from "lucide-react";

import FieldShell from "@/components/shared/form/FieldShell";
import { cn } from "@/lib/utils";

export interface RadioCardOption<T extends string> {
  value: T;
  label: string;
  description: string;
}

export interface RadioCardGroupProps<T extends string> {
  label: string;
  required?: boolean;
  options: RadioCardOption<T>[];
  value?: T;
  onChange: (value: T) => void;
  columns?: string;
  error?: string;
}

export default function RadioCardGroup<T extends string>({
  label,
  required,
  options,
  value,
  onChange,
  columns = "sm:grid-cols-2",
  error,
}: RadioCardGroupProps<T>) {
  return (
    <FieldShell label={label} required={required} error={error}>
      <div className={cn("grid grid-cols-1 gap-2.5", columns)}>
        {options.map((option) => {
          const isSelected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={cn(
                "relative flex flex-col gap-1 rounded-[12px] border p-3 text-left transition-colors",
                isSelected ? "border-secondary bg-secondary/5" : "border-border bg-card hover:bg-muted/40",
              )}
            >
              <span className="font-outfit text-[13px] font-bold text-primary-navy-dark">{option.label}</span>
              <span className="font-outfit text-[11px] text-muted-foreground">{option.description}</span>
              {isSelected && (
                <span className="absolute top-2.5 right-2.5 flex size-5 items-center justify-center rounded-full bg-secondary text-white">
                  <Check size={12} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </FieldShell>
  );
}
