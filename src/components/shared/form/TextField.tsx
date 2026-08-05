import { forwardRef, useId, type ReactNode } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import FieldShell from "./FieldShell";

export interface TextFieldProps
  extends Omit<React.ComponentProps<"input">, "size"> {
  label?: ReactNode;
  required?: boolean;
  error?: string;
  helperText?: ReactNode;
  labelAction?: ReactNode;
  /** Icon rendered inside the input, left-aligned */
  leadingIcon?: ReactNode;
  /** Icon or inline action (e.g. a "Regenerate" link) rendered inside the input, right-aligned */
  trailing?: ReactNode;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
}

const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      label,
      required,
      error,
      helperText,
      labelAction,
      leadingIcon,
      trailing,
      id,
      containerClassName,
      labelClassName,
      inputClassName,
      className,
      disabled,
      ...inputProps
    },
    ref,
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <FieldShell
        htmlFor={inputId}
        label={label}
        required={required}
        labelAction={labelAction}
        helperText={helperText}
        error={error}
        disabled={disabled}
        containerClassName={containerClassName}
        labelClassName={labelClassName}
      >
        <div className="relative flex items-center">
          {leadingIcon && (
            <span className="pointer-events-none absolute left-3.5 flex items-center text-muted-foreground [&_svg]:size-4">
              {leadingIcon}
            </span>
          )}
          <Input
            id={inputId}
            ref={ref}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            className={cn(
              "h-[42px] w-full rounded-[10px] border-border bg-white px-3.5 font-outfit text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/20",
              leadingIcon && "pl-10",
              trailing && "pr-11",
              error &&
                "border-critical focus-visible:border-critical focus-visible:ring-critical/20",
              inputClassName,
              className,
            )}
            {...inputProps}
          />
          {trailing && (
            <span className="absolute right-3.5 flex items-center text-muted-foreground [&_svg]:size-4">
              {trailing}
            </span>
          )}
        </div>
      </FieldShell>
    );
  },
);

export default TextField;
