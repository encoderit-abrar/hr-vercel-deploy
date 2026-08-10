import type { ReactNode } from "react";

export interface SettingsSubsectionProps {
  title: string;
  children: ReactNode;
}

export default function SettingsSubsection({
  title,
  children,
}: SettingsSubsectionProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="border-b border-[#EEF1F4] dark:border-border pb-2.5">
        <span className="font-outfit text-[12px] font-bold tracking-[0.05em] text-[#94A3B8] dark:text-muted-foreground uppercase">
          {title}
        </span>
      </div>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}
