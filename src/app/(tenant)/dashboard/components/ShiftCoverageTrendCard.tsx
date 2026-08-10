"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

import Card from "@/components/shared/Card";
import { useTheme } from "@/components/shared/ThemeProvider";
import { SHIFT_COVERAGE_TREND } from "../data";

export default function ShiftCoverageTrendCard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const barFill = isDark ? "#4a85c5" : "#1E3A5F";
  const trackFill = isDark ? "#263346" : "#C9D6E6";
  const tickFill = isDark ? "#8e9eaf" : "#94A3B8";

  const chartData = SHIFT_COVERAGE_TREND.map((point) => ({
    ...point,
    gap: 100 - point.value,
  }));

  return (
    <Card padding="p-5" className="gap-5">
      <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
        Shift Coverage Trend
      </h3>
      <div className="h-[170px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
          >
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: tickFill }}
            />
            <YAxis hide domain={[0, 100]} />
            <Bar
              dataKey="value"
              stackId="coverage"
              fill={barFill}
              radius={[0, 0, 5, 5]}
              isAnimationActive={false}
              maxBarSize={38}
            />
            <Bar
              dataKey="gap"
              stackId="coverage"
              fill={trackFill}
              radius={[5, 5, 0, 0]}
              isAnimationActive={false}
              maxBarSize={38}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
