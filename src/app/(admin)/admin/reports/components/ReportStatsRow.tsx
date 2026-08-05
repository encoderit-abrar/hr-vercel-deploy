import { DollarSign, TrendingDown, TrendingUp, Users } from "lucide-react";
import type { ReactNode } from "react";

import StatCard, { StatLabel } from "@/components/shared/StatCard";
import TrendIndicator from "@/components/shared/TrendIndicator";
import { REPORT_STATS } from "../data";

const STAT_ICONS: Record<string, ReactNode> = {
  "monthly-revenue": <DollarSign size={18} />,
  "tenant-growth": <TrendingUp size={18} />,
  "active-users": <Users size={18} />,
  "churn-rate": <TrendingDown size={18} />,
};

export default function ReportStatsRow() {
  return (
    <div className="grid grid-cols-1 gap-[15px] sm:grid-cols-2 lg:grid-cols-4">
      {REPORT_STATS.map((stat) => (
        <StatCard
          key={stat.id}
          top={
            <div className="flex items-center justify-between gap-2">
              <StatLabel className="font-semibold text-primary-navy-dark">
                {stat.label}
              </StatLabel>
              <span className="text-muted-foreground">
                {STAT_ICONS[stat.id]}
              </span>
            </div>
          }
          value={stat.value}
          bottom={
            <TrendIndicator
              direction={stat.trend.direction}
              value={stat.trend.value}
              variant="inline"
              compareLabel={stat.compareLabel}
            />
          }
        />
      ))}
    </div>
  );
}
