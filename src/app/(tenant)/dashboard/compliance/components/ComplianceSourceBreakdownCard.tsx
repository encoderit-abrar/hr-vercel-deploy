"use client";

import { ListChecks } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import Card from "@/components/shared/Card";
import type { ComplianceSourceBreakdown } from "../data";

export interface ComplianceSourceBreakdownCardProps {
  sources: ComplianceSourceBreakdown[];
  total: number;
  onViewAllIssues: () => void;
}

export default function ComplianceSourceBreakdownCard({ sources, total, onViewAllIssues }: ComplianceSourceBreakdownCardProps) {
  return (
    <Card padding="p-0" className="min-w-0 flex-1 gap-0">
      <div className="flex flex-col gap-0.5 border-b border-border p-4">
        <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Compliance Source Breakdown</span>
        <span className="font-outfit text-[11.5px] text-muted-foreground">Open issues by originating module</span>
      </div>

      <div className="flex flex-1 items-center gap-4 p-4">
        <div className="relative size-[110px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={sources}
                dataKey="count"
                nameKey="source"
                innerRadius={38}
                outerRadius={55}
                stroke="none"
                isAnimationActive={false}
              >
                {sources.map((source) => (
                  <Cell key={source.source} fill={source.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-outfit text-[17px] font-bold text-primary-navy-dark">{total}</span>
            <span className="font-outfit text-[10.5px] text-muted-foreground">Total Issues</span>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          {sources.map((source) => (
            <div key={source.source} className="flex items-center justify-between gap-2">
              <span className="flex min-w-0 items-center gap-1.5 font-outfit text-[11.5px] text-muted-foreground">
                <span className="size-2 shrink-0 rounded-[2px]" style={{ backgroundColor: source.color }} />
                <span className="truncate">{source.source}</span>
              </span>
              <span className="shrink-0 font-outfit text-[11.5px] font-semibold text-primary-navy-dark">
                {source.count} ({source.percent}%)
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onViewAllIssues}
        className="flex items-center justify-center gap-1.5 border-t border-border py-2.5 font-outfit text-[12.5px] font-semibold text-secondary transition-colors hover:bg-muted"
      >
        <ListChecks size={13} />
        View All Issues
      </button>
    </Card>
  );
}
