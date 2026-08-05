import { forwardRef, useId, type ReactNode } from "react";

import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import FieldShell from "./FieldShell";

export interface TextareaFieldProps extends React.ComponentProps<"textarea"> {
  label?: ReactNode;
  required?: boolean;
  error?: string;
  helperText?: ReactNode;
  labelAction?: ReactNode;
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
      helperText,
      labelAction,
      id,
      containerClassName,
      labelClassName,
      textareaClassName,
      className,
      disabled,
      rows = 4,
      ...textareaProps
    },
    ref,
  ) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;

    return (
      <FieldShell
        htmlFor={textareaId}
        label={label}
        required={required}
        labelAction={labelAction}
        helperText={helperText}
        error={error}
        disabled={disabled}
        containerClassName={containerClassName}
        labelClassName={labelClassName}
      >
        <Textarea
          id={textareaId}
          ref={ref}
          disabled={disabled}
          rows={rows}
          aria-invalid={Boolean(error)}
          className={cn(
            "min-h-[110px] resize-y rounded-[10px] border-border bg-white px-3.5 py-3 font-outfit text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/20",
            error &&
              "border-critical focus-visible:border-critical focus-visible:ring-critical/20",
            textareaClassName,
            className,
          )}
          {...textareaProps}
        />
      </FieldShell>
    );
  },
);

export default TextareaField;
