"use client";

import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

export interface UnsavedChangesDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDiscard: () => void;
  onSaveDraft?: () => void;
  title?: string;
  description?: string;
  discardLabel?: string;
  keepEditingLabel?: string;
  saveDraftLabel?: string;
}

export default function UnsavedChangesDialog({
  open,
  onOpenChange,
  onDiscard,
  onSaveDraft,
  title = "Discard unsaved changes?",
  description = "You have unsaved edits on this form. If you leave now, they'll be lost.",
  discardLabel = "Discard",
  keepEditingLabel = "Keep editing",
  saveDraftLabel = "Save as draft",
}: UnsavedChangesDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="gap-5 rounded-[16px] border-none p-5 shadow-[0px_24px_70px_-12px_rgba(16,41,67,0.45)] sm:max-w-[420px] sm:p-6"
      >
        <div className="flex items-start gap-3.5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-critical-bg text-critical">
            <AlertTriangle className="size-5" />
          </span>
          <div className="flex flex-col gap-1">
            <DialogTitle className="font-outfit text-[16px] font-semibold text-foreground">
              {title}
            </DialogTitle>
            <DialogDescription className="font-outfit text-[13px] text-muted-foreground">
              {description}
            </DialogDescription>
          </div>
        </div>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <DialogClose render={<Button variant="outline" />}>
            {keepEditingLabel}
          </DialogClose>
          {onSaveDraft && (
            <Button variant="secondary" onClick={onSaveDraft}>
              {saveDraftLabel}
            </Button>
          )}
          <Button variant="destructive" onClick={onDiscard}>
            {discardLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
