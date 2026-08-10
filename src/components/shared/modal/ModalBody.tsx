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
   *
   * Below `lg`, the stacked columns don't each get their own bounded scroll
   * region (there isn't enough height to split fairly between them) — instead
   * this outer container scrolls as one column so every region's full content
   * is reachable. At `lg` and up each column manages its own scroll instead.
   */
  unstyled?: boolean;
}

export function ModalBody({
  children,
  className,
  unstyled = false,
}: ModalBodyProps) {
  return (
    <div
      className={cn(
        "flex min-h-0 flex-1 bg-muted/20",
        unstyled
          ? "flex-col overflow-y-auto lg:flex-row lg:overflow-hidden"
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
        "flex shrink-0 flex-col gap-3 border-b border-border bg-muted/20 p-3 sm:p-4 lg:overflow-y-auto lg:border-r lg:border-b-0",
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

export function ModalBodyContent({
  children,
  className,
}: ModalBodyContentProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-5 px-4 py-4 sm:px-6 sm:py-5 lg:min-h-0 lg:flex-1 lg:overflow-y-auto",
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
        "flex shrink-0 flex-col gap-4 border-t border-border bg-card p-3 sm:p-4 lg:max-h-none lg:overflow-y-auto lg:border-t-0 lg:border-l",
        width,
        className,
      )}
    >
      {children}
    </div>
  );
}
