import { Clock } from "lucide-react";

import { OVERTIME_COSTS } from "../../data";
import DualSeriesChartCard from "./DualSeriesChartCard";

export default function OvertimeCostsCard() {
  return (
    <DualSeriesChartCard
      icon={Clock}
      iconBgClassName="bg-warning-bg"
      iconTextClassName="text-warning"
      title="Overtime Costs"
      subtitle={OVERTIME_COSTS.subtitle}
      badgeLabel={OVERTIME_COSTS.trend}
      badgeTone="critical"
      value={OVERTIME_COSTS.total}
      note="total OT · this period"
      series={OVERTIME_COSTS.series}
      legendPrimary={OVERTIME_COSTS.legendPrimary}
      legendSecondary={OVERTIME_COSTS.legendSecondary}
      primaryColor="#E8A33D"
      secondaryColor="#C9D6E6"
    />
  );
}
