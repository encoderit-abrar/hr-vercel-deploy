import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { forwardRef, useId } from "react";

export interface FormFieldProps extends React.ComponentProps<"input"> {
  /** Omit to render a label-less input (e.g. grouped fields under a section heading) */
  label?: string;
  required?: boolean;
  error?: string;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
}

const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  function FormField(
    {
      label,
      required,
      error,
      id,
      containerClassName,
      labelClassName,
      inputClassName,
      className,
      ...inputProps
    },
    ref,
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <div className={cn("flex flex-col gap-1.5", containerClassName)}>
        {label && (
          <Label
            htmlFor={inputId}
            className={cn(
              "font-manrope text-[13px] font-bold text-primary-navy-dark",
              labelClassName,
            )}
          >
            {label}
            {required && <span className="text-critical">*</span>}
          </Label>
        )}
        <Input
          id={inputId}
          ref={ref}
          aria-invalid={Boolean(error)}
          aria-label={label ?? inputProps["aria-label"] ?? (typeof inputProps.placeholder === "string" ? inputProps.placeholder : undefined)}
          className={cn(
            "h-[50px] rounded-xl border-border bg-white px-4 font-manrope text-[14px] text-primary-navy-dark placeholder:text-muted-foreground focus-visible:border-secondary focus-visible:ring-secondary/20",
            error && "border-critical focus-visible:border-critical focus-visible:ring-critical/20",
            inputClassName,
            className,
          )}
          {...inputProps}
        />
        {error && (
          <span className="font-manrope text-[12.5px] text-critical">{error}</span>
        )}
      </div>
    );
  },
);

export default FormField;
