"use client";

import { Home } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import Card from "@/components/shared/Card";
import { useTheme } from "@/components/shared/ThemeProvider";
import { OCCUPANCY_RATES } from "../../data";

export default function OccupancyRatesCard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const trackColor = isDark ? "#263346" : "#E5EAF0";

  const overallPercent = Number.parseInt(OCCUPANCY_RATES.value, 10);
  const ringData = [
    { name: "occupied", value: overallPercent },
    { name: "remainder", value: 100 - overallPercent },
  ];

  return (
    <Card padding="p-0" className="min-w-0 flex-1 gap-0">
      <div className="flex items-center justify-between gap-2 border-b border-border p-4">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
            <Home size={15} />
          </span>
          <div className="flex flex-col">
            <span className="font-outfit text-[13px] font-bold text-primary-navy-dark">Occupancy Rates</span>
            <span className="font-outfit text-[11px] text-muted-foreground">{OCCUPANCY_RATES.subtitle}</span>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-success-bg px-2.5 py-1 font-outfit text-[11px] font-semibold text-success">
          {OCCUPANCY_RATES.trend}
        </span>
      </div>

      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-baseline gap-1.5">
          <span className="font-outfit text-[19px] font-bold text-primary-navy-dark">{OCCUPANCY_RATES.value}</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">{OCCUPANCY_RATES.note}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative size-[72px] shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ringData}
                  dataKey="value"
                  innerRadius={26}
                  outerRadius={34}
                  startAngle={90}
                  endAngle={-270}
                  stroke="none"
                  isAnimationActive={false}
                >
                  <Cell fill="#1E3A5F" />
                  <Cell fill={trackColor} />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="font-outfit text-[13px] font-bold text-primary-navy-dark">{OCCUPANCY_RATES.value}</span>
            </div>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-2">
            {OCCUPANCY_RATES.residences.map((residence) => (
              <div key={residence.name} className="flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-1.5 font-outfit text-[11.5px] text-muted-foreground">
                  <span className="size-2 shrink-0 rounded-[2px]" style={{ backgroundColor: residence.color }} />
                  <span className="truncate">{residence.name}</span>
                </span>
                <span className="shrink-0 font-outfit text-[11.5px] font-semibold text-primary-navy-dark">
                  {residence.occupied}/{residence.capacity}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
