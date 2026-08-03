"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";
import { forwardRef, ReactNode, useId, useState } from "react";

export interface PasswordFieldProps
  extends Omit<React.ComponentProps<"input">, "type"> {
  label: string;
  required?: boolean;
  error?: string;
  /** Optional trailing element next to the label, e.g. a "Forgot password?" link */
  labelAction?: ReactNode;
  containerClassName?: string;
}

const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
  function PasswordField(
    {
      label,
      required,
      error,
      labelAction,
      id,
      containerClassName,
      className,
      ...inputProps
    },
    ref,
  ) {
    const [visible, setVisible] = useState(false);
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <div className={cn("flex flex-col gap-1.5", containerClassName)}>
        <div className="flex items-center justify-between">
          <Label
            htmlFor={inputId}
            className="font-manrope text-[13px] font-bold text-primary-navy-dark"
          >
            {label}
            {required && <span className="text-critical">*</span>}
          </Label>
          {labelAction}
        </div>
        <div className="relative">
          <Input
            id={inputId}
            ref={ref}
            type={visible ? "text" : "password"}
            aria-invalid={Boolean(error)}
            className={cn(
              "h-[50px] rounded-xl border-border bg-white px-4 pr-11 font-manrope text-[14px] text-primary-navy-dark placeholder:text-muted-foreground focus-visible:border-secondary focus-visible:ring-secondary/20",
              error && "border-critical focus-visible:border-critical focus-visible:ring-critical/20",
              className,
            )}
            {...inputProps}
          />
          <button
            type="button"
            onClick={() => setVisible((prev) => !prev)}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-3.5 -translate-y-1/2 text-muted-foreground"
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {error && (
          <span className="font-manrope text-[12.5px] text-critical">{error}</span>
        )}
      </div>
    );
  },
);

export default PasswordField;
