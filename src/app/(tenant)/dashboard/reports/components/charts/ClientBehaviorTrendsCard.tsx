import { Activity } from "lucide-react";

import { CLIENT_BEHAVIOR_TRENDS } from "../../data";
import DualSeriesChartCard from "./DualSeriesChartCard";

export default function ClientBehaviorTrendsCard() {
  return (
    <DualSeriesChartCard
      icon={Activity}
      iconBgClassName="bg-critical-bg"
      iconTextClassName="text-critical"
      title="Client Behavior Trends"
      subtitle={CLIENT_BEHAVIOR_TRENDS.subtitle}
      badgeLabel={CLIENT_BEHAVIOR_TRENDS.trend}
      badgeTone="success"
      value={CLIENT_BEHAVIOR_TRENDS.value}
      note={CLIENT_BEHAVIOR_TRENDS.note}
      series={CLIENT_BEHAVIOR_TRENDS.series}
      legendPrimary={CLIENT_BEHAVIOR_TRENDS.legendPrimary}
      legendSecondary={CLIENT_BEHAVIOR_TRENDS.legendSecondary}
      primaryColor="#D64545"
      secondaryColor="#E8A33D"
    />
  );
}
