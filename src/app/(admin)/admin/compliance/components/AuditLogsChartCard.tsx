"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import Card from "@/components/shared/Card";
import { AUDIT_CATEGORY_DATA, TOTAL_AUDIT_EVENTS } from "../data";

export default function AuditLogsChartCard() {
  return (
    <Card className="min-w-0 gap-5 lg:flex-1">
      <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
        Audit Logs (Last 7 Days)
      </h3>

      <div className="flex flex-col items-center gap-2 py-2">
        <div className="relative size-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={AUDIT_CATEGORY_DATA}
                dataKey="value"
                nameKey="label"
                innerRadius={62}
                outerRadius={88}
                startAngle={90}
                endAngle={-270}
                stroke="none"
                isAnimationActive={false}
              >
                {AUDIT_CATEGORY_DATA.map((category) => (
                  <Cell key={category.label} fill={category.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-0.5">
            <span className="font-heading text-2xl font-bold text-primary-navy-dark">
              {TOTAL_AUDIT_EVENTS.toLocaleString()}
            </span>
            <span className="text-[12px] text-muted-foreground">
              Total Events
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2">
          {AUDIT_CATEGORY_DATA.map((category) => (
            <div key={category.label} className="flex items-center gap-1.5">
              <span
                className="size-2.5 shrink-0 rounded-[3px]"
                style={{ backgroundColor: category.color }}
              />
              <span className="text-[12.5px] text-foreground">
                {category.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
