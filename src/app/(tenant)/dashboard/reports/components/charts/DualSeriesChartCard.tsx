"use client";

import type { LucideIcon } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

import Card from "@/components/shared/Card";
import { useTheme } from "@/components/shared/ThemeProvider";
import { cn } from "@/lib/utils";
import type { WeeklySeriesPoint } from "../../data";

export interface DualSeriesChartCardProps {
  icon: LucideIcon;
  iconBgClassName: string;
  iconTextClassName: string;
  title: string;
  subtitle: string;
  badgeLabel: string;
  badgeTone: "success" | "critical" | "warning";
  value: string;
  note: string;
  series: WeeklySeriesPoint[];
  legendPrimary: string;
  legendSecondary: string;
  primaryColor: string;
  secondaryColor: string;
}

const BADGE_STYLES: Record<"success" | "critical" | "warning", string> = {
  success: "bg-success-bg text-success",
  critical: "bg-critical-bg text-critical",
  warning: "bg-warning-bg text-warning",
};

export default function DualSeriesChartCard({
  icon: Icon,
  iconBgClassName,
  iconTextClassName,
  title,
  subtitle,
  badgeLabel,
  badgeTone,
  value,
  note,
  series,
  legendPrimary,
  legendSecondary,
  primaryColor,
  secondaryColor,
}: DualSeriesChartCardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const tickFill = isDark ? "#8e9eaf" : "#94A3B8";

  return (
    <Card padding="p-0" className="min-w-0 flex-1 gap-0">
      <div className="flex items-center justify-between gap-2 border-b border-border p-4">
        <div className="flex items-center gap-2.5">
          <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-[10px]", iconBgClassName, iconTextClassName)}>
            <Icon size={15} />
          </span>
          <div className="flex flex-col">
            <span className="font-outfit text-[13px] font-bold text-primary-navy-dark">{title}</span>
            <span className="font-outfit text-[11px] text-muted-foreground">{subtitle}</span>
          </div>
        </div>
        <span className={cn("shrink-0 rounded-full px-2.5 py-1 font-outfit text-[11px] font-semibold", BADGE_STYLES[badgeTone])}>
          {badgeLabel}
        </span>
      </div>

      <div className="flex flex-col gap-2 p-4">
        <div className="flex items-baseline gap-1.5">
          <span className="font-outfit text-[19px] font-bold text-primary-navy-dark">{value}</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">{note}</span>
        </div>

        <div className="h-[100px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={series} margin={{ top: 4, right: 0, left: 0, bottom: 0 }} barGap={2}>
              <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: tickFill }} />
              <YAxis hide />
              <Bar dataKey="primary" fill={primaryColor} radius={[3, 3, 0, 0]} isAnimationActive={false} maxBarSize={16} />
              <Bar dataKey="secondary" fill={secondaryColor} radius={[3, 3, 0, 0]} isAnimationActive={false} maxBarSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center gap-4 border-t border-border pt-2.5">
          <span className="flex items-center gap-1.5 font-outfit text-[11px] text-muted-foreground">
            <span className="size-2 rounded-[2px]" style={{ backgroundColor: primaryColor }} />
            {legendPrimary}
          </span>
          <span className="flex items-center gap-1.5 font-outfit text-[11px] text-muted-foreground">
            <span className="size-2 rounded-[2px]" style={{ backgroundColor: secondaryColor }} />
            {legendSecondary}
          </span>
        </div>
      </div>
    </Card>
  );
}
