"use client";

import { PieChart as PieChartIcon } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import Card from "@/components/shared/Card";
import type { TaskStatusBreakdown } from "../data";

const STATUS_COLORS: Record<keyof TaskStatusBreakdown, string> = {
  completed: "#3FA66D",
  pending: "#E8A33D",
  overdue: "#D64545",
};

const STATUS_LABELS: Record<keyof TaskStatusBreakdown, string> = {
  completed: "Completed",
  pending: "Pending",
  overdue: "Overdue",
};

export default function TaskStatusBreakdownCard({ breakdown }: { breakdown: TaskStatusBreakdown }) {
  const entries = (Object.keys(breakdown) as (keyof TaskStatusBreakdown)[]).map((key) => ({
    key,
    label: STATUS_LABELS[key],
    value: breakdown[key],
    color: STATUS_COLORS[key],
  }));

  return (
    <Card padding="p-0" className="min-w-0 flex-1 gap-0">
      <div className="flex items-center gap-2.5 border-b border-border p-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
          <PieChartIcon size={15} />
        </span>
        <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Task Status Breakdown</span>
      </div>

      <div className="flex flex-1 items-center gap-4 p-4">
        <div className="relative size-[100px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={entries} dataKey="value" nameKey="label" innerRadius={34} outerRadius={50} stroke="none" isAnimationActive={false}>
                {entries.map((entry) => (
                  <Cell key={entry.key} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-outfit text-[17px] font-bold text-primary-navy-dark">{breakdown.completed}</span>
            <span className="font-outfit text-[10.5px] text-muted-foreground">Completed</span>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          {entries.map((entry) => (
            <div key={entry.key} className="flex items-center justify-between gap-2">
              <span className="flex min-w-0 items-center gap-1.5 font-outfit text-[11.5px] text-muted-foreground">
                <span className="size-2 shrink-0 rounded-[2px]" style={{ backgroundColor: entry.color }} />
                {entry.label}
              </span>
              <span className="shrink-0 font-outfit text-[11.5px] font-semibold text-primary-navy-dark">{entry.value}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
