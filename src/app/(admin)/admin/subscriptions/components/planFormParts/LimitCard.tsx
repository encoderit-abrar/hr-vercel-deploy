import type { ReactNode } from "react";

import NumberStepperField from "@/components/shared/form/NumberStepperField";
import FieldGroupLabel from "./FieldGroupLabel";

export default function LimitCard({
  icon,
  label,
  required,
  value,
  onChange,
  suffix,
  max,
}: {
  icon: ReactNode;
  label: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  suffix?: string;
  max?: number;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-[13px] border border-border bg-card p-3.5">
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-accent text-accent-foreground">
          {icon}
        </span>
        <FieldGroupLabel required={required}>{label}</FieldGroupLabel>
      </div>
      <NumberStepperField
        value={value}
        onChange={onChange}
        suffix={suffix}
        max={max}
        placeholder="Unlimited"
      />
    </div>
  );
}
