import PageHeading from "@/components/shared/PageHeading";
import StatCard, { StatLabel } from "@/components/shared/StatCard";
import { cn } from "@/lib/utils";
import CriticalAlertsBanner from "./components/CriticalAlertsBanner";
import MedicationComplianceCard from "./components/MedicationComplianceCard";
import RecentActivityTable from "./components/RecentActivityTable";
import ResidenceStatusCard from "./components/ResidenceStatusCard";
import ShiftCoverageTrendCard from "./components/ShiftCoverageTrendCard";
import TodaysOperationsCard from "./components/TodaysOperationsCard";
import { DASHBOARD_STATS } from "./data";

export default function TenantDashboardPage() {
  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Dashboard" />

      <CriticalAlertsBanner />

      <div className="grid grid-cols-2 gap-[15px] sm:grid-cols-4 lg:grid-cols-8">
        {DASHBOARD_STATS.map((stat) => (
          <StatCard
            key={stat.id}
            tone={stat.tone}
            padding="p-4"
            top={<StatLabel uppercase>{stat.label}</StatLabel>}
            value={stat.value}
            valueClassName={cn("text-[22px]", stat.valueClassName)}
          />
        ))}
      </div>

      <div className="flex min-w-0 flex-col gap-[15px] lg:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-[15px]">
          <TodaysOperationsCard />

          <div className="grid grid-cols-1 gap-[15px] lg:grid-cols-2">
            <ShiftCoverageTrendCard />
            <MedicationComplianceCard />
          </div>

          <RecentActivityTable />
        </div>

        <ResidenceStatusCard />
      </div>
    </div>
  );
}
