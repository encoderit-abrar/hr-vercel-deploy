"use client";

import { ChevronDown } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import { useTheme } from "@/components/shared/ThemeProvider";

const DATA = [
  { month: "Dec 2023", value: 72 },
  { month: "Jan 2024", value: 78 },
  { month: "Feb 2024", value: 86 },
  { month: "Mar 2024", value: 95 },
  { month: "Apr 2024", value: 104 },
  { month: "May 2024", value: 114 },
  { month: "Jun 2024", value: 128 },
];

function ChartDot({
  cx,
  cy,
  dotFill,
}: {
  cx?: number;
  cy?: number;
  dotFill: string;
}) {
  if (cx === undefined || cy === undefined) return null;
  return <circle cx={cx} cy={cy} r={4} fill={dotFill} stroke="#2563EB" strokeWidth={2.4} />;
}

export default function TenantGrowthChart() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const gridStroke = isDark ? "#263346" : "#EEF1F4";
  const tickFill = isDark ? "#8e9eaf" : "#94A3B8";
  const labelFill = isDark ? "#f3f4f6" : "#16293F";
  const dotFill = isDark ? "#162232" : "#ffffff";

  return (
    <div className="flex w-full flex-col items-stretch rounded-[10px] border border-c-eee bg-card px-[22px] py-5 shadow-[0px_1px_2px_0px_rgba(16,42,67,0.04)]">
      <div className="flex items-start justify-between gap-3 pb-1.5">
        <div>
          <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
            Tenant Growth
          </h3>
          <p className="text-xs text-info">Total active tenants over time</p>
        </div>

        <button
          type="button"
          className="flex h-[34px] shrink-0 cursor-pointer items-center gap-2 rounded-[9px] border border-[#E4E8ED] dark:border-border bg-[#F7F9FB] dark:bg-muted px-3 text-[12.5px] font-medium text-[#54627A] dark:text-muted-foreground"
        >
          Last 6 Months
          <ChevronDown size={14} />
        </button>
      </div>

      <div className="h-[290px] w-full py-[25.5px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={DATA} margin={{ top: 20, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="tenantGrowthFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.16} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke={gridStroke} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: tickFill }}
              padding={{ left: 10, right: 10 }}
            />
            <YAxis
              domain={[0, 150]}
              ticks={[0, 25, 50, 75, 100, 125, 150]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: tickFill }}
              width={28}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#2563EB"
              strokeWidth={2.4}
              fill="url(#tenantGrowthFill)"
              dot={<ChartDot dotFill={dotFill} />}
              activeDot={false}
              isAnimationActive={false}
            >
              <LabelList
                dataKey="value"
                position="top"
                offset={10}
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  fill: labelFill,
                }}
              />
            </Area>
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-2 border-t border-[#EEF1F4] dark:border-border pt-3.5">
        <span className="size-2.5 rounded-[3px] bg-primary" />
        <span className="text-[12.5px] font-medium text-info">
          Total Tenants
        </span>
      </div>
    </div>
  );
}
