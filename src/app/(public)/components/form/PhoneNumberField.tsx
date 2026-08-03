import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { forwardRef, useId } from "react";

export interface PhoneNumberFieldProps
  extends Omit<React.ComponentProps<"input">, "id"> {
  label: string;
  required?: boolean;
  error?: string;
  countryFlag?: string;
  countryCode?: string;
  id?: string;
  containerClassName?: string;
}

const PhoneNumberField = forwardRef<HTMLInputElement, PhoneNumberFieldProps>(
  function PhoneNumberField(
    {
      label,
      required,
      error,
      countryFlag = "🇺🇸",
      countryCode = "+1",
      id,
      containerClassName,
      className,
      ...inputProps
    },
    ref,
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <div className={cn("flex flex-col gap-1.5", containerClassName)}>
        <Label
          htmlFor={inputId}
          className="font-manrope text-[13px] font-bold text-primary-navy-dark"
        >
          {label}
          {required && <span className="text-critical">*</span>}
        </Label>
        <div className="flex items-stretch gap-2.5">
          <span className="flex items-center gap-1.5 rounded-xl border border-border bg-white px-3 font-manrope text-[14px] text-primary-navy-dark">
            <span>{countryFlag}</span>
            <span className="text-muted-foreground">{countryCode}</span>
          </span>
          <Input
            id={inputId}
            ref={ref}
            type="tel"
            aria-invalid={Boolean(error)}
            className={cn(
              "h-[50px] flex-1 rounded-xl border-border bg-white px-4 font-manrope text-[14px] text-primary-navy-dark placeholder:text-muted-foreground focus-visible:border-secondary focus-visible:ring-secondary/20",
              error && "border-critical focus-visible:border-critical focus-visible:ring-critical/20",
              className,
            )}
            {...inputProps}
          />
        </div>
        {error && (
          <span className="font-manrope text-[12.5px] text-critical">{error}</span>
        )}
      </div>
    );
  },
);

export default PhoneNumberField;
