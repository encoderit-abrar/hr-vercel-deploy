"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import Card from "@/components/shared/Card";
import type { DocumentCategoryBreakdown } from "../data";

export interface DocumentCategoriesCardProps {
  categories: DocumentCategoryBreakdown[];
  total: number;
  onViewAllCategories: () => void;
}

export default function DocumentCategoriesCard({
  categories,
  total,
  onViewAllCategories,
}: DocumentCategoriesCardProps) {
  return (
    <Card padding="p-0" className="min-w-0 flex-1 gap-0">
      <div className="border-b border-border p-4">
        <h3 className="font-outfit text-[15px] font-bold text-primary-navy-dark">Document Categories</h3>
      </div>

      <div className="flex flex-col items-center gap-5 p-5 sm:flex-row">
        <div className="relative size-[132px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categories}
                dataKey="count"
                nameKey="label"
                innerRadius={46}
                outerRadius={66}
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
            <span className="font-outfit text-[19px] font-bold text-primary-navy-dark">{total.toLocaleString()}</span>
            <span className="font-outfit text-[10px] font-semibold text-muted-foreground uppercase">Documents</span>
          </div>
        </div>

        <div className="flex w-full min-w-0 flex-col">
          {categories.map((category, index) => (
            <div
              key={category.label}
              className={
                index !== categories.length - 1
                  ? "flex items-center justify-between gap-3 border-b border-[#EEF1F4] py-2 dark:border-border"
                  : "flex items-center justify-between gap-3 py-2"
              }
            >
              <span className="flex min-w-0 items-center gap-2 font-outfit text-[12.5px] text-foreground">
                <span className="size-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: category.color }} />
                <span className="truncate">{category.label}</span>
              </span>
              <span className="shrink-0 font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
                {category.count} <span className="font-normal text-muted-foreground">({category.percent})</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border p-3">
        <button
          type="button"
          onClick={onViewAllCategories}
          className="w-full text-center font-outfit text-[12.5px] font-semibold text-secondary hover:underline"
        >
          View All Categories
        </button>
      </div>
    </Card>
  );
}
