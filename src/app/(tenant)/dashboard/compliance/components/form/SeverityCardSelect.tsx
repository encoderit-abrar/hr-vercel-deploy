import { Check } from "lucide-react";

import FieldShell from "@/components/shared/form/FieldShell";
import { cn } from "@/lib/utils";
import { SEVERITY_OPTIONS } from "../../complianceFormOptions";

const TONE: Record<string, string> = {
  Low: "border-secondary bg-secondary/5",
  Medium: "border-warning bg-warning-bg",
  High: "border-critical bg-critical-bg",
  Critical: "border-critical bg-critical-bg",
};

export interface SeverityCardSelectProps {
  value?: string;
  onChange: (value: "Low" | "Medium" | "High" | "Critical") => void;
  error?: string;
}

export default function SeverityCardSelect({ value, onChange, error }: SeverityCardSelectProps) {
  return (
    <FieldShell label="Severity" required error={error}>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {SEVERITY_OPTIONS.map((option) => {
          const isSelected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={cn(
                "relative flex flex-col gap-1 rounded-[12px] border p-3 text-left transition-colors",
                isSelected ? TONE[option.value] : "border-border bg-card hover:bg-muted/40",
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
