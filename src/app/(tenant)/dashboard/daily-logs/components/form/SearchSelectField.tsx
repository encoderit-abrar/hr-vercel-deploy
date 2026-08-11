"use client";

import { Search } from "lucide-react";
import { useState } from "react";

export interface SearchSelectOption {
  id: string;
  label: string;
  sublabel?: string;
}

export interface SearchSelectFieldProps {
  label: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  options: SearchSelectOption[];
  placeholder?: string;
  helperText?: string;
  error?: string;
  containerClassName?: string;
}

export default function SearchSelectField({
  label,
  required,
  value,
  onChange,
  options,
  placeholder = "Search…",
  helperText,
  error,
  containerClassName,
}: SearchSelectFieldProps) {
  const [open, setOpen] = useState(false);

  const results = (
    value.trim()
      ? options.filter((option) => option.label.toLowerCase().includes(value.trim().toLowerCase()))
      : options
  ).slice(0, 5);

  return (
    <div className={`relative flex flex-col gap-1.5 ${containerClassName ?? ""}`}>
      <label className="font-outfit text-[13px] font-medium text-foreground">
        {label}
        {required && <span className="text-critical">*</span>}
      </label>
      <div className="relative">
        <Search
          size={14}
          className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder={placeholder}
          className="h-[42px] w-full rounded-[10px] border border-border bg-card pr-3.5 pl-9 font-outfit text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"
        />
      </div>
      {error ? (
        <span className="font-outfit text-[12.5px] text-critical">{error}</span>
      ) : (
        helperText && (
          <span className="font-outfit text-[12px] text-muted-foreground">{helperText}</span>
        )
      )}

      {open && results.length > 0 && (
        <div className="absolute top-full left-0 z-10 mt-1 flex w-full flex-col gap-0.5 rounded-[10px] border border-border bg-card p-1.5 shadow-[0px_4px_16px_-6px_rgba(16,42,67,0.14)]">
          {results.map((option) => (
            <button
              key={option.id}
              type="button"
              onMouseDown={() => {
                onChange(option.label);
                setOpen(false);
              }}
              className="flex flex-col items-start rounded-[8px] px-2.5 py-2 text-left transition-colors hover:bg-muted"
            >
              <span className="font-outfit text-[13px] font-medium text-foreground">
                {option.label}
              </span>
              {option.sublabel && (
                <span className="font-outfit text-[11.5px] text-muted-foreground">
                  {option.sublabel}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
