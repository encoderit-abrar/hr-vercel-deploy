import { Wallet } from "lucide-react";

import { PAYROLL_SUMMARIES } from "../../data";
import DualSeriesChartCard from "./DualSeriesChartCard";

export default function PayrollSummariesCard() {
  return (
    <DualSeriesChartCard
      icon={Wallet}
      iconBgClassName="bg-[#F1EAFE] dark:bg-[#241c3b]"
      iconTextClassName="text-[#7656D6] dark:text-[#9b85e0]"
      title="Payroll Summaries"
      subtitle={PAYROLL_SUMMARIES.subtitle}
      badgeLabel={PAYROLL_SUMMARIES.trend}
      badgeTone="success"
      value={PAYROLL_SUMMARIES.value}
      note={PAYROLL_SUMMARIES.note}
      series={PAYROLL_SUMMARIES.series}
      legendPrimary={PAYROLL_SUMMARIES.legendPrimary}
      legendSecondary={PAYROLL_SUMMARIES.legendSecondary}
      primaryColor="#2A5DA6"
      secondaryColor="#D64545"
    />
  );
}
