"use client";

import { AlertTriangle, Trash2 } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button, type buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";

export type ConfirmDialogTone = "danger" | "warning" | "default";

const TONE_STYLES: Record<
  ConfirmDialogTone,
  {
    iconBg: string;
    iconColor: string;
    confirmVariant: VariantProps<typeof buttonVariants>["variant"];
    defaultIcon: ReactNode;
  }
> = {
  danger: {
    iconBg: "bg-critical-bg",
    iconColor: "text-critical",
    confirmVariant: "destructive",
    defaultIcon: <Trash2 className="size-5" />,
  },
  warning: {
    iconBg: "bg-warning-bg",
    iconColor: "text-warning",
    confirmVariant: "admin",
    defaultIcon: <AlertTriangle className="size-5" />,
  },
  default: {
    iconBg: "bg-accent",
    iconColor: "text-accent-foreground",
    confirmVariant: "admin",
    defaultIcon: <AlertTriangle className="size-5" />,
  },
};

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Runs on confirm; the dialog closes automatically once it resolves. Throwing keeps the dialog open. */
  onConfirm: () => void | Promise<void>;
  title: ReactNode;
  description?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Visual tone — "danger" for destructive actions like delete */
  tone?: ConfirmDialogTone;
  icon?: ReactNode;
}

export default function ConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "default",
  icon,
}: ConfirmDialogProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const toneStyle = TONE_STYLES[tone];

  const handleConfirm = async () => {
    setIsConfirming(true);
    try {
      await onConfirm();
      onOpenChange(false);
    } finally {
      setIsConfirming(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !isConfirming && onOpenChange(next)}>
      <DialogContent
        showCloseButton={false}
        className="gap-5 rounded-[16px] border-none p-5 shadow-[0px_24px_70px_-12px_rgba(16,41,67,0.45)] sm:max-w-[420px] sm:p-6"
      >
        <div className="flex items-start gap-3.5">
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full",
              toneStyle.iconBg,
              toneStyle.iconColor,
            )}
          >
            {icon ?? toneStyle.defaultIcon}
          </span>
          <div className="flex flex-col gap-1">
            <DialogTitle className="font-outfit text-[16px] font-semibold text-foreground">
              {title}
            </DialogTitle>
            {description && (
              <DialogDescription className="font-outfit text-[13px] text-muted-foreground">
                {description}
              </DialogDescription>
            )}
          </div>
        </div>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <DialogClose render={<Button variant="outline" disabled={isConfirming} />}>
            {cancelLabel}
          </DialogClose>
          <Button
            variant={toneStyle.confirmVariant}
            onClick={handleConfirm}
            disabled={isConfirming}
          >
            {isConfirming ? "Please wait…" : confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
