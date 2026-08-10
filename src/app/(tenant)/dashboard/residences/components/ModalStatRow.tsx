import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type ModalStatTone = "blue" | "green" | "amber" | "red" | "purple";

const TONE_STYLES: Record<ModalStatTone, string> = {
  blue: "bg-[#EAF0F9] text-[#2A5DA6] dark:bg-[#1a2942] dark:text-[#7ba7e0]",
  green: "bg-[#EAF6F0] text-[#2E8C58] dark:bg-[#132e1f] dark:text-[#4fb97d]",
  amber: "bg-[#FBF3E9] text-[#B4791C] dark:bg-[#3b2d17] dark:text-[#f5b054]",
  red: "bg-[#FBEAEC] text-[#C6485C] dark:bg-[#3b1b1f] dark:text-[#e8798a]",
  purple: "bg-[#F1EAFE] text-[#6A4BC7] dark:bg-[#241c3b] dark:text-[#9b85e0]",
};

export interface ModalStatRowItem {
  label: string;
  value: string | number;
  icon: ReactNode;
  tone: ModalStatTone;
}

export default function ModalStatRow({ stats }: { stats: ModalStatRowItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex items-center gap-3 rounded-[15px] border border-[#EAEEF2] bg-card p-4 shadow-[0px_1px_3px_0px_rgba(20,40,70,0.04)] dark:border-border"
        >
          <span
            className={cn(
              "flex size-[42px] shrink-0 items-center justify-center rounded-[12px] [&_svg]:size-[18px]",
              TONE_STYLES[stat.tone],
            )}
          >
            {stat.icon}
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="font-heading text-[22px] leading-none font-extrabold tracking-[-0.025em] text-primary-navy-dark">
              {stat.value}
            </span>
            <span className="font-outfit text-[12px] font-semibold text-muted-foreground">
              {stat.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
