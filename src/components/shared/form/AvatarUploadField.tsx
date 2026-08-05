"use client";

import { Camera, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import FieldShell from "./FieldShell";

export interface AvatarUploadFieldProps {
  label?: ReactNode;
  helperText?: ReactNode;
  error?: string;
  /** Initials shown when no image is selected */
  fallback?: string;
  /** Existing image URL, e.g. when editing a record */
  defaultImageUrl?: string;
  value?: File | null;
  onChange?: (file: File | null) => void;
  disabled?: boolean;
  accept?: string;
  id?: string;
  containerClassName?: string;
}

export default function AvatarUploadField({
  label,
  helperText,
  error,
  fallback = "?",
  defaultImageUrl,
  value,
  onChange,
  disabled,
  accept = "image/*",
  id,
  containerClassName,
}: AvatarUploadFieldProps) {
  const [internalFile, setInternalFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const file = value !== undefined ? value : internalFile;

  const objectUrl = useMemo(
    () => (file ? URL.createObjectURL(file) : undefined),
    [file],
  );

  useEffect(() => {
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [objectUrl]);

  const previewUrl = objectUrl ?? defaultImageUrl;

  const setFile = (next: File | null) => {
    setInternalFile(next);
    onChange?.(next);
  };

  return (
    <FieldShell
      htmlFor={inputId}
      label={label}
      helperText={helperText}
      error={error}
      disabled={disabled}
      containerClassName={cn("items-start", containerClassName)}
    >
      <div className="relative inline-flex">
        <Avatar size="lg" className="size-20">
          {previewUrl && <AvatarImage src={previewUrl} alt="Avatar preview" />}
          <AvatarFallback className="text-lg font-semibold">
            {fallback}
          </AvatarFallback>
        </Avatar>

        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          aria-label="Upload avatar"
          className="absolute -right-1 -bottom-1 flex size-7 items-center justify-center rounded-full border-2 border-white bg-primary text-primary-foreground transition-colors hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50"
        >
          <Camera className="size-3.5" />
        </button>

        {previewUrl && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => setFile(null)}
            aria-label="Remove avatar"
            className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full border border-border bg-white text-muted-foreground transition-colors hover:text-critical disabled:pointer-events-none disabled:opacity-50"
          >
            <X className="size-3" />
          </button>
        )}

        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={accept}
          disabled={disabled}
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          className="hidden"
        />
      </div>
    </FieldShell>
  );
}
