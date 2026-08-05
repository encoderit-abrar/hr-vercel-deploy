import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface ModalFooterProps {
  /** Contextual text on the left, e.g. "Step 2 of 4" or a last-saved timestamp */
  left?: ReactNode;
  /** Button cluster on the right — always composed by the consumer, never hardcoded */
  right?: ReactNode;
  className?: string;
}

export default function ModalFooter({ left, right, className }: ModalFooterProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 flex-col items-stretch gap-3 border-t border-border bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4",
        className,
      )}
    >
      {left && (
        <div className="font-outfit text-[12.5px] text-muted-foreground">
          {left}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-2.5">
        {right}
      </div>
    </div>
  );
}
