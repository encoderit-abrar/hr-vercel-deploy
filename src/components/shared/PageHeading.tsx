import { ReactNode } from "react";

import { cn } from "@/lib/utils";

type PageHeadingProps = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  /**
   * Lets the title and the children (actions) row wrap onto separate lines
   * and lets the children themselves wrap, instead of forcing everything
   * onto one non-wrapping row. Opt-in — default behavior (single row, no
   * wrap) is unchanged for existing callers. Use this when the header has
   * several action controls that would otherwise overflow on small screens.
   */
  wrap?: boolean;
};

export default function PageHeading({
  title,
  subtitle,
  children,
  wrap = false,
}: PageHeadingProps) {
  return (
    <div
      className={cn(
        "flex w-full items-center justify-between gap-4",
        wrap && "flex-wrap",
      )}
    >
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-[26px] font-semibold text-primary">
          {title}
        </h1>
        {subtitle && <p className="text-sm text-info">{subtitle}</p>}
      </div>

      {children && (
        <div
          className={cn(
            "flex shrink-0 items-center justify-end gap-2",
            wrap && "w-full flex-wrap sm:w-auto",
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}
