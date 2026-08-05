import { Phone } from "lucide-react";
import { forwardRef, type ReactNode } from "react";

import TextField, { type TextFieldProps } from "./TextField";

export interface PhoneFieldProps extends Omit<TextFieldProps, "type" | "leadingIcon"> {
  leadingIcon?: ReactNode;
}

const PhoneField = forwardRef<HTMLInputElement, PhoneFieldProps>(
  function PhoneField(
    { leadingIcon = <Phone />, placeholder = "(555) 123-4567", ...props },
    ref,
  ) {
    return (
      <TextField
        ref={ref}
        type="tel"
        inputMode="tel"
        placeholder={placeholder}
        leadingIcon={leadingIcon}
        {...props}
      />
    );
  },
);

export default PhoneField;
