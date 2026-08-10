import type { ReactNode } from "react";

import Tags from "@/components/shared/Tags";
import { cn } from "@/lib/utils";
import type { TagVariant } from "../../data";

export type TimelineConnectorTone = "green" | "amber" | "red";

const CONNECTOR_DOT: Record<TimelineConnectorTone, string> = {
  green: "border-[#2E8C58] bg-[#EAF6F0] dark:border-[#4fb97d] dark:bg-[#132e1f]",
  amber: "border-[#B4791C] bg-[#FBF3E9] dark:border-[#f5b054] dark:bg-[#3b2d17]",
  red: "border-[#C6485C] bg-[#FBEAEC] dark:border-[#e8798a] dark:bg-[#3b1b1f]",
};

export interface TimelineEntryProps {
  time: string;
  categoryLabel: string;
  categoryTone: string;
  title: string;
  avatarInitials?: string;
  avatarName?: string;
  detail?: string;
  detailIcon?: ReactNode;
  notes?: string;
  status?: { label: string; variant: TagVariant };
  connectorTone: TimelineConnectorTone;
}

export function TimelineEntry({
  time,
  categoryLabel,
  categoryTone,
  title,
  avatarInitials,
  avatarName,
  detail,
  detailIcon,
  notes,
  status,
  connectorTone,
}: TimelineEntryProps) {
  return (
    <div className="relative flex gap-3 pb-3.5 last:pb-0">
      <div className="relative z-10 flex w-3.5 shrink-0 justify-center pt-[18px]">
        <span
          className={cn(
            "size-3.5 shrink-0 rounded-full border-2",
            CONNECTOR_DOT[connectorTone],
          )}
        />
      </div>

      <div className="flex flex-1 flex-col gap-2.5 rounded-[14px] border border-[#EAEEF2] bg-card p-4 shadow-[0px_1px_3px_0px_rgba(20,40,70,0.04)] dark:border-border">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-outfit text-[13px] font-extrabold text-primary-navy-dark">
            {time}
          </span>
          <span
            className={cn(
              "rounded-full px-2.5 py-1 font-outfit text-[11px] font-semibold",
              categoryTone,
            )}
          >
            {categoryLabel}
          </span>
          {status && (
            <Tags variant={status.variant} shape="rounded" size="sm" className="ml-auto">
              {status.label}
            </Tags>
          )}
        </div>

        <h4 className="font-outfit text-[14px] font-bold text-primary-navy-dark">{title}</h4>

        {(avatarName || detail) && (
          <div className="flex flex-wrap items-center gap-3.5 font-outfit text-[12px] text-muted-foreground">
            {avatarInitials && avatarName && (
              <span className="flex items-center gap-1.5">
                <span className="flex size-5 items-center justify-center rounded-[6px] bg-accent text-[9px] font-semibold text-accent-foreground">
                  {avatarInitials}
                </span>
                {avatarName}
              </span>
            )}
            {detail && (
              <span className="flex items-center gap-1.5">
                {detailIcon}
                {detail}
              </span>
            )}
          </div>
        )}

        {notes && (
          <p className="rounded-[10px] border border-border bg-muted/40 px-3 py-2.5 font-outfit text-[12px] text-muted-foreground">
            <span className="font-semibold text-foreground">Notes: </span>
            {notes}
          </p>
        )}
      </div>
    </div>
  );
}

export default function Timeline({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex flex-col">
      <div className="absolute top-[25px] bottom-[25px] left-[6px] w-0.5 bg-border" />
      {children}
    </div>
  );
}
