"use client";

import { ListChecks } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import Card from "@/components/shared/Card";
import { useTheme } from "@/components/shared/ThemeProvider";
import type { TaskCategorySummary } from "../data";

export interface TaskCategorySummaryCardProps {
  categories: TaskCategorySummary[];
  completionPercent: number;
}

export default function TaskCategorySummaryCard({ categories, completionPercent }: TaskCategorySummaryCardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const trackColor = isDark ? "#263346" : "#E9F0F5";

  const ringData = [
    { name: "completed", value: completionPercent },
    { name: "remainder", value: 100 - completionPercent },
  ];

  return (
    <Card padding="p-0" className="min-w-0 flex-1 gap-0">
      <div className="flex items-center gap-2.5 border-b border-border p-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
          <ListChecks size={15} />
        </span>
        <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Task Category Summary</span>
      </div>

      <div className="flex flex-1 items-center gap-4 p-4">
        <div className="relative size-[100px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={ringData}
                dataKey="value"
                innerRadius={34}
                outerRadius={50}
                startAngle={90}
                endAngle={-270}
                stroke="none"
                isAnimationActive={false}
              >
                <Cell fill="#3FA66D" />
                <Cell fill={trackColor} />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-outfit text-[17px] font-bold text-primary-navy-dark">{completionPercent}%</span>
            <span className="font-outfit text-[10.5px] text-muted-foreground">Completed</span>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          {categories.map((category) => (
            <div key={category.category} className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-outfit text-[11.5px] text-muted-foreground">{category.category}</span>
                <span className="shrink-0 font-outfit text-[11.5px] font-semibold text-primary-navy-dark">
                  {category.percent}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-secondary" style={{ width: `${category.percent}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
