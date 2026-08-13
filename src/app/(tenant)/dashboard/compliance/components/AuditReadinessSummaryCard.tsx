"use client";

import { ClipboardCheck } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import Card from "@/components/shared/Card";
import { useTheme } from "@/components/shared/ThemeProvider";
import { cn } from "@/lib/utils";
import type { AuditDomainReadiness } from "../data";

export interface AuditReadinessSummaryCardProps {
  score: number;
  domains: AuditDomainReadiness[];
  onViewChecklist: () => void;
}

export default function AuditReadinessSummaryCard({ score, domains, onViewChecklist }: AuditReadinessSummaryCardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const trackColor = isDark ? "#263346" : "#E9F0F5";

  const ringData = [
    { name: "ready", value: score },
    { name: "remainder", value: 100 - score },
  ];

  return (
    <Card padding="p-0" className="min-w-0 flex-1 gap-0">
      <div className="flex flex-col gap-0.5 border-b border-border p-4">
        <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Audit Readiness Summary</span>
        <span className="font-outfit text-[11.5px] text-muted-foreground">Readiness across audit domains</span>
      </div>

      <div className="flex flex-1 items-center gap-4 p-4">
        <div className="relative size-[120px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={ringData}
                dataKey="value"
                innerRadius={44}
                outerRadius={60}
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
            <span className="font-outfit text-[19px] font-bold text-primary-navy-dark">{score}%</span>
            <span className="font-outfit text-[11px] text-muted-foreground">Ready</span>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          {domains.map((domain) => (
            <div key={domain.domain} className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-outfit text-[11.5px] text-muted-foreground">{domain.domain}</span>
                <span className="shrink-0 font-outfit text-[11.5px] font-semibold text-primary-navy-dark">
                  {domain.percent}%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn("h-full rounded-full", domain.percent < 75 ? "bg-critical" : "bg-secondary")}
                  style={{ width: `${domain.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onViewChecklist}
        className="flex items-center justify-center gap-1.5 border-t border-border py-2.5 font-outfit text-[12.5px] font-semibold text-secondary transition-colors hover:bg-muted"
      >
        <ClipboardCheck size={13} />
        View Audit Checklist
      </button>
    </Card>
  );
}
