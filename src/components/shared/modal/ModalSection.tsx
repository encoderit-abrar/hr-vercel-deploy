import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface ModalSectionProps {
  icon?: ReactNode;
  iconClassName?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Rendered top-right of the header row, e.g. an inline toggle or link */
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
  /** Field grid wrapper — override to change column count or drop the grid entirely */
  contentClassName?: string;
}

export default function ModalSection({
  icon,
  iconClassName,
  title,
  description,
  action,
  children,
  className,
  contentClassName,
}: ModalSectionProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-[14px] border border-border bg-card p-4 shadow-[0px_1px_3px_0px_rgba(16,42,67,0.04)] sm:gap-4 sm:p-5",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          {icon && (
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-accent text-accent-foreground [&_svg]:size-4",
                iconClassName,
              )}
            >
              {icon}
            </span>
          )}
          <div className="flex flex-col gap-0.5">
            <h3 className="font-outfit text-[14.5px] font-semibold text-foreground">
              {title}
            </h3>
            {description && (
              <p className="font-outfit text-[12.5px] text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        </div>
        {action}
      </div>
      {children && (
        <div
          className={cn(
            "grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2",
            contentClassName,
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}
