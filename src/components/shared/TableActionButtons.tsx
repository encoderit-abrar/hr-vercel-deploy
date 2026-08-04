"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export type TableAction = {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  tone?: "default" | "danger";
};

type TableActionButtonsProps = {
  actions: TableAction[];
  className?: string;
};

export default function TableActionButtons({
  actions,
  className,
}: TableActionButtonsProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {actions.map((action) => (
        <button
          key={action.label}
          type="button"
          aria-label={action.label}
          title={action.label}
          onClick={(e) => {
            e.stopPropagation();
            action.onClick();
          }}
          className={cn(
            "flex cursor-pointer items-center justify-center transition-colors",
            action.tone === "danger"
              ? "text-critical hover:text-critical/80"
              : "text-primary-navy-dark hover:text-primary",
          )}
        >
          {action.icon}
        </button>
      ))}
    </div>
  );
}
