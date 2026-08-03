"use client";

import { cn } from "@/lib/utils";
import { useRef } from "react";

export interface OtpInputFieldProps {
  length?: number;
  value: string;
  onChange: (code: string) => void;
  className?: string;
  boxClassName?: string;
  autoFocus?: boolean;
}

export default function OtpInputField({
  length = 6,
  value,
  onChange,
  className,
  boxClassName,
  autoFocus,
}: OtpInputFieldProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, index) => value[index] ?? "");

  const setDigit = (index: number, digit: string) => {
    const next = digits.slice();
    next[index] = digit;
    onChange(next.join(""));
  };

  const handleChange = (index: number, rawValue: string) => {
    const digit = rawValue.replace(/[^0-9]/g, "").slice(-1);
    setDigit(index, digit);

    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = event.clipboardData.getData("text").replace(/[^0-9]/g, "");
    if (!pasted) return;
    event.preventDefault();
    onChange(pasted.slice(0, length).padEnd(length, ""));
    const lastFilledIndex = Math.min(pasted.length, length) - 1;
    inputRefs.current[Math.max(lastFilledIndex, 0)]?.focus();
  };

  return (
    <div className={cn("flex justify-center gap-1.5 sm:gap-2.5", className)}>
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          autoFocus={autoFocus && index === 0}
          value={digit}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={handlePaste}
          className={cn(
            "size-10 rounded-xl border border-border bg-white text-center font-outfit text-[18px] font-semibold text-primary-navy-dark outline-none focus-visible:border-secondary focus-visible:ring-3 focus-visible:ring-secondary/20 sm:size-[52px] sm:text-[22px]",
            boxClassName,
          )}
        />
      ))}
    </div>
  );
}
