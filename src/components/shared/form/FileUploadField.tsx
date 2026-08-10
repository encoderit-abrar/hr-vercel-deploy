"use client";

import { FileText, UploadCloud, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import FieldShell from "./FieldShell";

export interface FileUploadFieldProps {
  label?: ReactNode;
  required?: boolean;
  error?: string;
  helperText?: ReactNode;
  hint?: ReactNode;
  accept?: string;
  multiple?: boolean;
  maxSizeMB?: number;
  disabled?: boolean;
  value?: File[];
  onChange?: (files: File[]) => void;
  id?: string;
  containerClassName?: string;
  labelClassName?: string;
  dropzoneClassName?: string;
  /** Shows an inline image preview inside the dropzone once a file is selected, instead of the upload prompt + file list. */
  previewImage?: boolean;
}

export default function FileUploadField({
  label,
  required,
  error,
  helperText,
  hint = "Images & PDF documents · up to 10MB each",
  accept,
  multiple = false,
  maxSizeMB = 10,
  disabled,
  value,
  onChange,
  id,
  containerClassName,
  labelClassName,
  dropzoneClassName,
  previewImage = false,
}: FileUploadFieldProps) {
  const [internalFiles, setInternalFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [sizeError, setSizeError] = useState<string>();
  const inputRef = useRef<HTMLInputElement>(null);
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const files = value ?? internalFiles;
  const previewFile = previewImage ? files[0] : undefined;

  const previewUrl = useMemo(
    () => (previewFile ? URL.createObjectURL(previewFile) : undefined),
    [previewFile],
  );

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const applyFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const incoming = Array.from(fileList);
    const oversized = incoming.find((file) => file.size > maxSizeMB * 1024 * 1024);
    if (oversized) {
      setSizeError(`"${oversized.name}" exceeds the ${maxSizeMB}MB limit`);
      return;
    }
    setSizeError(undefined);

    const nextFiles = multiple ? [...files, ...incoming] : [incoming[0]];
    setInternalFiles(nextFiles);
    onChange?.(nextFiles);
  };

  const removeFile = (index: number) => {
    const nextFiles = files.filter((_, i) => i !== index);
    setInternalFiles(nextFiles);
    onChange?.(nextFiles);
  };

  return (
    <FieldShell
      htmlFor={inputId}
      label={label}
      required={required}
      helperText={sizeError ?? helperText}
      error={sizeError ? undefined : error}
      disabled={disabled}
      containerClassName={containerClassName}
      labelClassName={labelClassName}
    >
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            if (!disabled) inputRef.current?.click();
          }
        }}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          if (!disabled) applyFiles(event.dataTransfer.files);
        }}
        className={cn(
          "relative flex cursor-pointer flex-col items-center gap-2 rounded-[14px] border-2 border-dashed border-border bg-muted/30 px-6 py-7 text-center transition-colors",
          isDragging && "border-ring bg-muted/60",
          disabled && "pointer-events-none cursor-not-allowed",
          (error || sizeError) && "border-critical",
          previewUrl && "border-solid p-0",
          dropzoneClassName,
        )}
      >
        {previewUrl ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt={previewFile?.name ?? "Preview"}
              className="h-40 w-full rounded-[12px] object-cover"
            />
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                removeFile(0);
              }}
              aria-label="Remove photo"
              className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
            >
              <X className="size-4" />
            </button>
          </>
        ) : (
          <>
            <span className="flex size-12 items-center justify-center rounded-[14px] bg-accent text-accent-foreground">
              <UploadCloud className="size-5" />
            </span>
            <p className="font-outfit text-sm font-semibold text-foreground">
              Click to upload <span className="font-normal text-muted-foreground">or drag &amp; drop</span>
            </p>
            <p className="font-outfit text-[11.5px] text-muted-foreground">{hint}</p>
          </>
        )}
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(event) => applyFiles(event.target.files)}
          className="hidden"
        />
      </div>

      {!previewUrl && files.length > 0 && (
        <ul className="flex flex-col gap-2">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center gap-2.5 rounded-[10px] border border-border bg-card px-3 py-2"
            >
              <FileText className="size-4 shrink-0 text-muted-foreground" />
              <span className="flex-1 truncate font-outfit text-[13px] text-foreground">
                {file.name}
              </span>
              <button
                type="button"
                onClick={() => removeFile(index)}
                aria-label={`Remove ${file.name}`}
                className="shrink-0 text-muted-foreground transition-colors hover:text-critical"
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </FieldShell>
  );
}
