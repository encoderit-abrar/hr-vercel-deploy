"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import Card from "@/components/shared/Card";
import type { ExpenseBreakdownCategory } from "../data";

function formatCurrencyShort(value: number): string {
  return `$${(value / 1000).toFixed(1)}K`;
}

export interface ExpenseBreakdownCardProps {
  categories: ExpenseBreakdownCategory[];
  onViewReport: () => void;
}

export default function ExpenseBreakdownCard({ categories, onViewReport }: ExpenseBreakdownCardProps) {
  const total = categories.reduce((sum, category) => sum + category.amount, 0);

  return (
    <Card padding="p-0" className="gap-0">
      <div className="border-b border-border p-4">
        <h3 className="font-outfit text-[14px] font-bold text-primary-navy-dark">Expense Breakdown</h3>
        <p className="font-outfit text-[12px] text-muted-foreground">Deductions & cost allocation</p>
      </div>

      <div className="flex flex-col items-center gap-4 p-4">
        <div className="relative size-[110px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categories}
                dataKey="amount"
                nameKey="label"
                innerRadius={36}
                outerRadius={54}
                startAngle={90}
                endAngle={-270}
                stroke="none"
                isAnimationActive={false}
              >
                {categories.map((category) => (
                  <Cell key={category.label} fill={category.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-0.5">
            <span className="font-outfit text-[17px] font-bold text-primary-navy-dark">
              {formatCurrencyShort(total)}
            </span>
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-x-3 gap-y-3">
          {categories.map((category) => (
            <div key={category.label} className="flex flex-col gap-1">
              <span className="flex items-center gap-1.5 font-outfit text-[12px] text-muted-foreground">
                <span className="size-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: category.color }} />
                {category.label}
              </span>
              <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
                {category.amount.toLocaleString("en-US", { style: "currency", currency: "USD" })}
                <span className="ml-1 font-outfit text-[11px] font-normal text-muted-foreground">
                  {category.percent}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border p-3">
        <button
          type="button"
          onClick={onViewReport}
          className="w-full text-center font-outfit text-[12.5px] font-semibold text-secondary hover:underline"
        >
          View Expense Report
        </button>
      </div>
    </Card>
  );
}
