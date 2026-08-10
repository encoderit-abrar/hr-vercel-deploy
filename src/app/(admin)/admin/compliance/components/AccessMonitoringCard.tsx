import { Activity, Globe, ShieldCheck, UserX } from "lucide-react";
import type { ReactNode } from "react";

import Card from "@/components/shared/Card";
import TrendIndicator from "@/components/shared/TrendIndicator";
import { ACCESS_MONITORING_STATS, type AccessMonitoringStat } from "../data";

const STAT_ICONS: Record<string, ReactNode> = {
  "active-sessions": <Activity size={16} />,
  "unique-ips": <Globe size={16} />,
  "privileged-accounts": <ShieldCheck size={16} />,
  "inactive-accounts": <UserX size={16} />,
};

function StatRow({ stat }: { stat: AccessMonitoringStat }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#EEF1F4] dark:border-border py-3.5 last:border-b-0 last:pb-0">
      <div className="flex items-center gap-2 text-primary">
        {STAT_ICONS[stat.id]}
        <span className="text-[14.5px] font-medium">{stat.label}</span>
      </div>
      <div className="flex items-center gap-2.5">
        <span className="text-[15px] font-semibold text-foreground">
          {stat.value}
        </span>
        {stat.trend && (
          <TrendIndicator
            direction={stat.trend.direction}
            value={stat.trend.value}
            variant="inline"
          />
        )}
      </div>
    </div>
  );
}

export default function AccessMonitoringCard() {
  return (
    <Card className="min-w-0 gap-5 lg:flex-1">
      <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
        Access Monitoring
      </h3>

      <div className="flex flex-col">
        {ACCESS_MONITORING_STATS.map((stat) => (
          <StatRow key={stat.id} stat={stat} />
        ))}
      </div>
    </Card>
  );
}
