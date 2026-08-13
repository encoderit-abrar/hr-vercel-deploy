"use client";

import { TrendingUp } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts";

import Card from "@/components/shared/Card";
import type { TaskTrendPoint } from "../data";

export interface TaskTrendCardProps {
  points: TaskTrendPoint[];
  change: string;
}

export default function TaskTrendCard({ points, change }: TaskTrendCardProps) {
  const values = points.map((point) => point.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const padding = Math.max((max - min) * 0.15, 1);

  return (
    <Card padding="p-0" className="min-w-0 flex-1 gap-0">
      <div className="flex items-center justify-between gap-2 border-b border-border p-4">
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Task Trend (Over Time)</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">
            Task completion trend over the last 5 weeks
          </span>
        </div>
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-success-bg px-2.5 py-1 font-outfit text-[11px] font-semibold text-success">
          <TrendingUp size={12} />
          {change}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-2 p-4">
        <div className="h-[100px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={points} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
              <YAxis hide domain={[min - padding, max + padding]} />
              <Line type="monotone" dataKey="value" stroke="#3FA66D" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border pt-2.5">
          {points.map((point) => (
            <span key={point.label} className="font-outfit text-[10.5px] text-muted-foreground">
              {point.label}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}
