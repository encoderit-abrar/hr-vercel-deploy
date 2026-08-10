"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { AlertTriangle } from "lucide-react";
import { useState } from "react";

export interface CloseTicketDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Runs on confirm; the dialog closes automatically once it resolves. Throwing keeps the dialog open. */
  onConfirm: () => void | Promise<void>;
  ticketSubject?: string;
}

export default function CloseTicketDialog({
  open,
  onOpenChange,
  onConfirm,
  ticketSubject,
}: CloseTicketDialogProps) {
  const [isConfirming, setIsConfirming] = useState(false);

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
    <Dialog
      open={open}
      onOpenChange={(next) => !isConfirming && onOpenChange(next)}
    >
      <DialogContent
        showCloseButton={false}
        className="gap-0 rounded-[18px] border-none p-0 shadow-[0px_24px_70px_-12px_rgba(16,41,67,0.45)] sm:max-w-[440px]"
      >
        <div className="flex flex-col items-center gap-2.5 px-6 pt-6 pb-5 text-center">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#FBF0E8] dark:bg-[#3b2d17] text-[#D06B29] dark:text-[#f5b054]">
            <AlertTriangle className="size-6" />
          </span>
          <DialogTitle className="font-outfit text-[19px] font-extrabold text-primary">
            Close Ticket?
          </DialogTitle>
          <DialogDescription className="font-outfit text-[14px] leading-[1.6] text-[#7B8898] dark:text-muted-foreground">
            Are you sure you want to close{" "}
            {ticketSubject ? (
              <>
                <span className="font-medium text-[#465364] dark:text-foreground">
                  &ldquo;{ticketSubject}&rdquo;
                </span>
                ?
              </>
            ) : (
              "this support ticket?"
            )}{" "}
            The conversation will become read-only after closing.
          </DialogDescription>
        </div>

        <div className="flex gap-2.5 px-6 pb-6">
          <DialogClose
            render={
              <Button
                variant="admin-outline"
                disabled={isConfirming}
                className="flex-1 rounded-[11px]"
              />
            }
          >
            Cancel
          </DialogClose>
          <Button
            onClick={handleConfirm}
            disabled={isConfirming}
            className="flex-1 rounded-[11px] bg-[#D06B29] text-white hover:bg-[#D06B29]/90"
          >
            {isConfirming ? "Closing…" : "Close Ticket"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
