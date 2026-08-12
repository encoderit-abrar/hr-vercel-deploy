import { X } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  DialogClose,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export interface ModalHeaderProps {
  icon?: ReactNode;
  iconClassName?: string;
  title: ReactNode;
  /** Inline pill next to the title, e.g. <Tags>Tenant Onboarding</Tags> or a "Draft" badge */
  badge?: ReactNode;
  description?: ReactNode;
  /** Renders below the title row, e.g. <ModalStatusBar ... /> */
  statusBar?: ReactNode;
  /** Renders in the icon row, just before the close button — e.g. a status badge */
  topRight?: ReactNode;
  showCloseButton?: boolean;
  className?: string;
}

export default function ModalHeader({
  icon,
  iconClassName,
  title,
  badge,
  description,
  statusBar,
  topRight,
  showCloseButton = true,
  className,
}: ModalHeaderProps) {
  return (
    <>
      <div
        className={cn(
          "flex shrink-0 flex-col gap-3 border-b border-border px-4 py-4 sm:gap-4 sm:px-6 sm:py-5",
          className,
        )}
      >
        <div className="flex items-start gap-3 sm:gap-4">
          {icon && (
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-primary text-primary-foreground [&_svg]:size-4 sm:size-11 sm:rounded-[12px] sm:[&_svg]:size-5",
                iconClassName,
              )}
            >
              {icon}
            </span>
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <DialogTitle className="font-outfit text-[16px] font-semibold tracking-[-0.01em] text-primary-navy-dark sm:text-[19px]">
                {title}
              </DialogTitle>
              {badge}
            </div>
            {description && (
              <DialogDescription className="font-outfit text-[12.5px] text-muted-foreground sm:text-[13.5px]">
                {description}
              </DialogDescription>
            )}
          </div>
          {topRight}
          {showCloseButton && (
            <DialogClose
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8 shrink-0 rounded-[10px] sm:size-9"
                />
              }
            >
              <X className="size-4" />
              <span className="sr-only">Close</span>
            </DialogClose>
          )}
        </div>
      </div>
      {statusBar}
    </>
  );
}
