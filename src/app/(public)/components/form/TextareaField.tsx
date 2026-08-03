import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { forwardRef, useId } from "react";

export interface TextareaFieldProps extends React.ComponentProps<"textarea"> {
  label: string;
  required?: boolean;
  error?: string;
  containerClassName?: string;
  labelClassName?: string;
  textareaClassName?: string;
}

const TextareaField = forwardRef<HTMLTextAreaElement, TextareaFieldProps>(
  function TextareaField(
    {
      label,
      required,
      error,
      id,
      containerClassName,
      labelClassName,
      textareaClassName,
      className,
      ...textareaProps
    },
    ref,
  ) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;

    return (
      <div className={cn("flex flex-col gap-1.5", containerClassName)}>
        <Label
          htmlFor={textareaId}
          className={cn(
            "font-manrope text-[13px] font-bold text-primary-navy-dark",
            labelClassName,
          )}
        >
          {label}
          {required && <span className="text-critical">*</span>}
        </Label>
        <Textarea
          id={textareaId}
          ref={ref}
          aria-invalid={Boolean(error)}
          className={cn(
            "min-h-[140px] rounded-xl border-border bg-white px-4 py-3.5 font-manrope text-[14px] text-primary-navy-dark placeholder:text-muted-foreground focus-visible:border-secondary focus-visible:ring-secondary/20",
            error && "border-critical focus-visible:border-critical focus-visible:ring-critical/20",
            textareaClassName,
            className,
          )}
          {...textareaProps}
        />
        {error && (
          <span className="font-manrope text-[12.5px] text-critical">{error}</span>
        )}
      </div>
    );
  },
);

export default TextareaField;
