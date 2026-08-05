import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface ModalBodyProps {
  children: ReactNode;
  className?: string;
  /**
   * Disables the default padding + scroll so children can compose their own
   * regions — use this when combining ModalBodyNav/ModalBodyContent/
   * ModalBodySidePanel as a multi-column layout. That layout stacks
   * vertically below the `lg` breakpoint and goes side-by-side at `lg` and up.
   */
  unstyled?: boolean;
}

export function ModalBody({ children, className, unstyled = false }: ModalBodyProps) {
  return (
    <div
      className={cn(
        "flex min-h-0 flex-1",
        unstyled
          ? "flex-col lg:flex-row"
          : "overflow-y-auto px-4 py-4 sm:px-6 sm:py-5",
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface ModalBodyNavProps {
  children: ReactNode;
  className?: string;
  width?: string;
}

export function ModalBodyNav({
  children,
  className,
  width = "w-full lg:w-[260px]",
}: ModalBodyNavProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 flex-col gap-3 overflow-y-auto border-b border-border bg-muted/20 p-3 sm:p-4 lg:border-r lg:border-b-0",
        width,
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface ModalBodyContentProps {
  children: ReactNode;
  className?: string;
}

export function ModalBodyContent({ children, className }: ModalBodyContentProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-5 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5",
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface ModalBodySidePanelProps {
  children: ReactNode;
  className?: string;
  width?: string;
}

export function ModalBodySidePanel({
  children,
  className,
  width = "w-full lg:w-[300px]",
}: ModalBodySidePanelProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 flex-col gap-4 overflow-y-auto border-t border-border bg-muted/20 p-3 sm:p-4 lg:border-t-0 lg:border-l",
        width,
        className,
      )}
    >
      {children}
    </div>
  );
}
