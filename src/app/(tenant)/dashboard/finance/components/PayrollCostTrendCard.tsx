"use client";

import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

import Card from "@/components/shared/Card";
import { useTheme } from "@/components/shared/ThemeProvider";
import type { PayrollCostTrendPoint } from "../data";

export interface PayrollCostTrendCardProps {
  data: PayrollCostTrendPoint[];
  currentLabel: string;
  trend: string;
  onViewFullAnalytics: () => void;
}

export default function PayrollCostTrendCard({
  data,
  currentLabel,
  trend,
  onViewFullAnalytics,
}: PayrollCostTrendCardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const strokeColor = isDark ? "#4a85c5" : "#1E3A5F";
  const tickFill = isDark ? "#8e9eaf" : "#94A3B8";

  return (
    <Card padding="p-0" className="gap-0">
      <div className="flex items-start justify-between gap-3 border-b border-border p-4">
        <div className="flex flex-col gap-0.5">
          <h3 className="font-outfit text-[14px] font-bold text-primary-navy-dark">Payroll Cost Trend</h3>
          <p className="font-outfit text-[12px] text-muted-foreground">Gross payroll · last 6 months</p>
        </div>
        <span className="shrink-0 rounded-[6px] bg-success-bg px-2 py-1 font-outfit text-[11px] font-semibold text-success">
          ▲ {trend}
        </span>
      </div>

      <div className="flex flex-col gap-1 p-4">
        <div className="flex items-baseline gap-2">
          <span className="font-outfit text-[22px] font-bold text-primary-navy-dark">{currentLabel}</span>
          <span className="font-outfit text-[12px] text-muted-foreground">this period</span>
        </div>

        <div className="h-[90px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="payrollCostTrendFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={strokeColor} stopOpacity={0.2} />
                  <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: tickFill }} />
              <YAxis hide domain={["dataMin - 10", "dataMax + 10"]} />
              <Area
                type="monotone"
                dataKey="value"
                stroke={strokeColor}
                strokeWidth={2}
                fill="url(#payrollCostTrendFill)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="border-t border-border p-3">
        <button
          type="button"
          onClick={onViewFullAnalytics}
          className="w-full text-center font-outfit text-[12.5px] font-semibold text-secondary hover:underline"
        >
          View full analytics
        </button>
      </div>
    </Card>
  );
}
