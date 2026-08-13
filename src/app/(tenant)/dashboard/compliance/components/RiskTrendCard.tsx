"use client";

import { FileBarChart2, TrendingUp } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts";

import Card from "@/components/shared/Card";
import type { RiskTrendPoint } from "../data";

export interface RiskTrendCardProps {
  currentIndex: number;
  change: string;
  points: RiskTrendPoint[];
  onViewFullReport: () => void;
}

export default function RiskTrendCard({ currentIndex, change, points, onViewFullReport }: RiskTrendCardProps) {
  const values = points.map((point) => point.index);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const padding = Math.max((max - min) * 0.15, 1);

  return (
    <Card padding="p-0" className="min-w-0 flex-1 gap-0">
      <div className="flex items-center justify-between gap-2 border-b border-border p-4">
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Risk Trend (Over Time)</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">Composite risk index</span>
        </div>
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-critical-bg px-2.5 py-1 font-outfit text-[11px] font-semibold text-critical">
          <TrendingUp size={12} />
          {change}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-2 p-4">
        <div className="flex items-baseline gap-1.5">
          <span className="font-outfit text-[24px] font-bold text-primary-navy-dark">{currentIndex}</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">current risk index</span>
        </div>

        <div className="h-[80px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={points} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
              <YAxis hide domain={[min - padding, max + padding]} />
              <Line type="monotone" dataKey="index" stroke="#D64545" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center gap-3 border-t border-border pt-2.5">
          {points.map((point) => (
            <span key={point.label} className="font-outfit text-[10.5px] text-muted-foreground">
              {point.label}
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onViewFullReport}
        className="flex items-center justify-center gap-1.5 border-t border-border py-2.5 font-outfit text-[12.5px] font-semibold text-secondary transition-colors hover:bg-muted"
      >
        <FileBarChart2 size={13} />
        View Full Report
      </button>
    </Card>
  );
}
