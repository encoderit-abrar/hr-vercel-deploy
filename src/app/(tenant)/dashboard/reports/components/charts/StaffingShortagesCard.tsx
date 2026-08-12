import { Users } from "lucide-react";

import { STAFFING_SHORTAGES } from "../../data";
import DualSeriesChartCard from "./DualSeriesChartCard";

export default function StaffingShortagesCard() {
  return (
    <DualSeriesChartCard
      icon={Users}
      iconBgClassName="bg-secondary/10"
      iconTextClassName="text-secondary"
      title="Staffing Shortages"
      subtitle={STAFFING_SHORTAGES.subtitle}
      badgeLabel={STAFFING_SHORTAGES.badge}
      badgeTone="warning"
      value={STAFFING_SHORTAGES.value}
      note={STAFFING_SHORTAGES.note}
      series={STAFFING_SHORTAGES.series}
      legendPrimary={STAFFING_SHORTAGES.legendPrimary}
      legendSecondary={STAFFING_SHORTAGES.legendSecondary}
      primaryColor="#3FA66D"
      secondaryColor="#7656D6"
    />
  );
}
