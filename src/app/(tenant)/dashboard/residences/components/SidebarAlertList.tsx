import { AlertCircle, AlertTriangle, Bell } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { SidebarListItem } from "../data";

const TONE_STYLES: Record<
  SidebarListItem["tone"],
  { card: string; icon: ReactNode; iconWrap: string; action: string }
> = {
  danger: {
    card: "border-[#F5DEDE] bg-[#FDF3F3] dark:border-[#4a2323] dark:bg-[#2a1616]",
    icon: <AlertCircle size={13} />,
    iconWrap: "bg-critical-bg text-critical",
    action:
      "rounded-full bg-secondary px-2.5 py-1 text-white hover:bg-secondary/90",
  },
  warning: {
    card: "border-[#F3E6D0] bg-[#FEFAF3] dark:border-[#3b2d17] dark:bg-[#241c0f]",
    icon: <AlertTriangle size={13} />,
    iconWrap:
      "bg-[#FFF7E8] text-[#E9A23B] dark:bg-[#3b2d17] dark:text-[#f5b054]",
    action:
      "rounded-full bg-secondary px-2.5 py-1 text-white hover:bg-secondary/90",
  },
  info: {
    card: "border-border bg-card",
    icon: <Bell size={13} />,
    iconWrap: "bg-muted text-muted-foreground",
    action: "font-semibold text-secondary hover:text-secondary-teal-hover",
  },
};

export interface SidebarAlertListProps {
  title: string;
  subtitle?: string;
  items: SidebarListItem[];
  emptyLabel?: string;
}

export default function SidebarAlertList({
  title,
  subtitle,
  items,
  emptyLabel = "Nothing needs attention right now.",
}: SidebarAlertListProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-[8px] bg-critical-bg text-critical [&_svg]:size-3.5">
          <Bell size={14} />
        </span>
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
            {title}
          </span>
          {subtitle && (
            <span className="font-outfit text-[11.5px] text-muted-foreground">
              {subtitle}
            </span>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <p className="font-outfit text-[12px] text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {items.map((item) => {
            const tone = TONE_STYLES[item.tone];
            return (
              <div
                key={item.title}
                className={cn(
                  "flex flex-col gap-2 rounded-[12px] border p-3",
                  tone.card,
                )}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={cn(
                      "flex size-6 shrink-0 items-center justify-center rounded-full",
                      tone.iconWrap,
                    )}
                  >
                    {tone.icon}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
                      {item.title}
                    </span>
                    <span className="font-outfit text-[11.5px] text-muted-foreground">
                      {item.detail}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between pl-[34px]">
                  <span className="font-outfit text-[11px] text-muted-foreground">
                    {item.sinceLabel}
                  </span>
                  <button
                    type="button"
                    className={cn(
                      "font-outfit text-[11px] font-semibold transition-colors",
                      tone.action,
                    )}
                  >
                    {item.actionLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
