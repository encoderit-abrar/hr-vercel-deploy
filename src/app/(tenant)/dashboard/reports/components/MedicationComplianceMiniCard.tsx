"use client";

import { Pill } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import Card from "@/components/shared/Card";
import { useTheme } from "@/components/shared/ThemeProvider";
import { hexToRgba } from "@/lib/utils";
import { MEDICATION_COMPLIANCE_MINI as data } from "../data";

const ACCENT = "#3FA66D";

export default function MedicationComplianceMiniCard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const trackColor = isDark ? "#263346" : "#E5EAF0";

  const ringData = [
    { name: "compliant", value: data.compliant },
    { name: "remainder", value: 100 - data.compliant },
  ];

  return (
    <Card padding="p-4" className="gap-1">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="font-outfit text-[13px] font-bold text-primary-navy-dark">{data.title}</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">{data.subtitle}</span>
        </div>
        <span
          className="flex size-8 shrink-0 items-center justify-center rounded-[10px]"
          style={{ backgroundColor: hexToRgba(ACCENT, 0.1), color: ACCENT }}
        >
          <Pill size={15} />
        </span>
      </div>

      <div className="flex items-baseline gap-2 pt-1.5">
        <span className="font-outfit text-[22px] font-bold text-primary-navy-dark">{data.value}</span>
        <span className="rounded-[6px] bg-success-bg px-2 py-0.5 font-outfit text-[11px] font-semibold text-success">
          {data.trend}
        </span>
        <span className="font-outfit text-[11px] text-muted-foreground">vs prior 30 days</span>
      </div>

      <div className="relative mx-auto my-2 size-[140px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={ringData}
              dataKey="value"
              innerRadius={54}
              outerRadius={70}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              isAnimationActive={false}
            >
              <Cell fill={ACCENT} />
              <Cell fill={trackColor} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-0.5">
          <span className="font-outfit text-[24px] font-bold text-primary-navy-dark">{data.value}</span>
          <span className="font-outfit text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
            Rate
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-border pt-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-outfit text-[12.5px] text-foreground">
            <span className="size-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: ACCENT }} />
            Compliant
          </span>
          <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">{data.compliant}%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-outfit text-[12.5px] text-foreground">
            <span className="size-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: trackColor }} />
            Non-compliant
          </span>
          <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">{data.nonCompliant}%</span>
        </div>
      </div>
    </Card>
  );
}
