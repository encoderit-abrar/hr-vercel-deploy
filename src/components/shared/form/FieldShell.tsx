import type { ReactNode } from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface FieldShellProps {
  htmlFor?: string;
  label?: ReactNode;
  required?: boolean;
  labelAction?: ReactNode;
  helperText?: ReactNode;
  error?: string;
  disabled?: boolean;
  containerClassName?: string;
  labelClassName?: string;
  children: ReactNode;
}

export default function FieldShell({
  htmlFor,
  label,
  required,
  labelAction,
  helperText,
  error,
  disabled,
  containerClassName,
  labelClassName,
  children,
}: FieldShellProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-[7px]",
        disabled && "opacity-50",
        containerClassName,
      )}
    >
      {(label || labelAction) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <Label
              htmlFor={htmlFor}
              className={cn(
                "font-outfit text-[13px] font-medium text-foreground",
                labelClassName,
              )}
            >
              {label}
              {required && <span className="text-critical">*</span>}
            </Label>
          )}
          {labelAction}
        </div>
      )}
      {children}
      {error ? (
        <span className="font-outfit text-[12.5px] text-critical">
          {error}
        </span>
      ) : helperText ? (
        <span className="font-outfit text-[12.5px] text-muted-foreground">
          {helperText}
        </span>
      ) : null}
    </div>
  );
}
