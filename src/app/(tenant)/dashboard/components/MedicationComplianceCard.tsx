"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import Card from "@/components/shared/Card";
import { useTheme } from "@/components/shared/ThemeProvider";
import { MEDICATION_COMPLIANCE } from "../data";

export default function MedicationComplianceCard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const trackColor = isDark ? "#263346" : "#E5EAF0";

  const data = [
    { name: "accuracy", value: MEDICATION_COMPLIANCE.accuracy },
    { name: "remainder", value: 100 - MEDICATION_COMPLIANCE.accuracy },
  ];

  return (
    <Card padding="p-5" className="gap-4">
      <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
        Medication Compliance
      </h3>

      <div className="relative mx-auto size-[150px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={54}
              outerRadius={74}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              isAnimationActive={false}
            >
              <Cell fill="#0E7C7B" />
              <Cell fill={trackColor} />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-0.5">
          <span className="font-heading text-xl font-bold text-primary-navy-dark">
            {MEDICATION_COMPLIANCE.accuracy}%
          </span>
          <span className="text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
            Accuracy
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-11 border-t border-border pt-4">
        <div className="flex flex-col items-center gap-0.5">
          <span className="font-heading text-lg font-bold text-secondary">
            {MEDICATION_COMPLIANCE.administered}
          </span>
          <span className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
            Administered
          </span>
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <span className="font-heading text-lg font-bold text-critical">
            {MEDICATION_COMPLIANCE.missed}
          </span>
          <span className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
            Missed
          </span>
        </div>
      </div>
    </Card>
  );
}
