"use client";

import type { ReactNode } from "react";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import UnsavedChangesDialog, {
  type UnsavedChangesDialogProps,
} from "./UnsavedChangesDialog";
import { useUnsavedChangesGuard } from "./useUnsavedChangesGuard";

export type ModalSize = "sm" | "md" | "lg" | "xl" | "2xl";

const sizeClassMap: Record<ModalSize, string> = {
  sm: "sm:max-w-[480px]",
  md: "sm:max-w-[640px]",
  lg: "sm:max-w-[760px]",
  xl: "sm:max-w-[940px]",
  "2xl": "sm:max-w-[1140px]",
};

export interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  size?: ModalSize;
  /** Fixed near-viewport height with internal scroll, matching the multi-step wizard modals */
  tall?: boolean;
  /**
   * When true (form has unsaved edits), any close attempt — Escape, outside
   * click, or a `DialogClose` button anywhere inside — is intercepted and an
   * UnsavedChangesDialog is shown instead of closing immediately.
   */
  isDirty?: boolean;
  /** Called once the user confirms they want to discard their changes */
  onDiscard?: () => void;
  unsavedChangesProps?: Partial<
    Omit<UnsavedChangesDialogProps, "open" | "onOpenChange" | "onDiscard">
  >;
  className?: string;
  children: ReactNode;
}

export default function Modal({
  open,
  onOpenChange,
  size = "lg",
  tall = false,
  isDirty = false,
  onDiscard,
  unsavedChangesProps,
  className,
  children,
}: ModalProps) {
  const { confirmOpen, requestClose, confirmDiscard, cancelDiscard } =
    useUnsavedChangesGuard({ isDirty, onDiscard });

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={(nextOpen, eventDetails) => {
          if (!nextOpen) {
            eventDetails.cancel();
            requestClose(() => onOpenChange(false));
            return;
          }
          onOpenChange(nextOpen);
        }}
      >
        <DialogContent
          showCloseButton={false}
          className={cn(
            "flex flex-col max-h-[90vh] gap-0 overflow-hidden rounded-[18px] border-none bg-white p-0 shadow-[0px_24px_70px_-12px_rgba(16,41,67,0.45)] sm:max-w-[calc(100%-2rem)]",
            sizeClassMap[size],
            tall && "h-[min(920px,calc(100vh-4rem))]",
            className,
          )}
        >
          {children}
        </DialogContent>
      </Dialog>

      <UnsavedChangesDialog
        open={confirmOpen}
        onOpenChange={(next) => {
          if (!next) cancelDiscard();
        }}
        onDiscard={confirmDiscard}
        {...unsavedChangesProps}
      />
    </>
  );
}
