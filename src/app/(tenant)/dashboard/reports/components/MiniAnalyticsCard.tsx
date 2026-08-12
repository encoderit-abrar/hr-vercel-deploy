"use client";

import { AlertTriangle, BookOpen, CalendarCheck, Package, Settings, type LucideIcon } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts";

import Card from "@/components/shared/Card";
import { hexToRgba } from "@/lib/utils";
import type { MiniAnalyticsCardData } from "../data";

const ICONS: Record<string, LucideIcon> = {
  "incident-frequency": AlertTriangle,
  "attendance-trend": CalendarCheck,
  "daily-log-completion": BookOpen,
  "inventory-usage": Package,
  "compliance-score": Settings,
};

export default function MiniAnalyticsCard({ data }: { data: MiniAnalyticsCardData }) {
  const Icon = ICONS[data.id] ?? AlertTriangle;
  const values = data.sparkline.map((point) => point.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const padding = Math.max((max - min) * 0.15, 1);

  return (
    <Card padding="p-4" className="gap-1">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[13px] font-bold text-primary-navy-dark">{data.title}</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">{data.subtitle}</span>
        </div>
        <span
          className="flex size-8 shrink-0 items-center justify-center rounded-[10px]"
          style={{ backgroundColor: hexToRgba(data.accentColor, 0.1), color: data.accentColor }}
        >
          <Icon size={15} />
        </span>
      </div>

      <div className="flex items-baseline gap-2 pt-1.5">
        <span className="font-outfit text-[22px] font-bold text-primary-navy-dark">{data.value}</span>
        <span
          className={
            data.trendTone === "success"
              ? "rounded-[6px] bg-success-bg px-2 py-0.5 font-outfit text-[11px] font-semibold text-success"
              : "rounded-[6px] bg-critical-bg px-2 py-0.5 font-outfit text-[11px] font-semibold text-critical"
          }
        >
          {data.trend}
        </span>
        <span className="font-outfit text-[11px] text-muted-foreground">vs prior 30 days</span>
      </div>

      <div className="h-[48px] w-full pt-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.sparkline} margin={{ top: 4, right: 2, left: 2, bottom: 0 }}>
            <YAxis hide domain={[min - padding, max + padding]} />
            <Line
              type="monotone"
              dataKey="value"
              stroke={data.accentColor}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
