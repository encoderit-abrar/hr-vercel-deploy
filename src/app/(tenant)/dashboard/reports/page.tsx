"use client";

import { Filter } from "lucide-react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import GenerateReportCard from "./components/GenerateReportCard";
import MedicationComplianceMiniCard from "./components/MedicationComplianceMiniCard";
import MiniAnalyticsCard from "./components/MiniAnalyticsCard";
import ReportLibraryTable from "./components/ReportLibraryTable";
import ReportsStatCards from "./components/ReportsStatCards";
import ClientBehaviorTrendsCard from "./components/charts/ClientBehaviorTrendsCard";
import OccupancyRatesCard from "./components/charts/OccupancyRatesCard";
import OvertimeCostsCard from "./components/charts/OvertimeCostsCard";
import PayrollSummariesCard from "./components/charts/PayrollSummariesCard";
import StaffingShortagesCard from "./components/charts/StaffingShortagesCard";
import { MINI_ANALYTICS_CARDS, REPORTS_STATS, REPORT_LIBRARY } from "./data";

export default function ReportsAnalyticsPage() {
  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Reports & Analytics">
        <Button variant="admin-outline" className="text-secondary">
          <Filter size={16} />
          Filter
        </Button>
        <Button variant="admin-outline" className="text-secondary">
          <ExportIcon size={16} />
          Export All
        </Button>
      </PageHeading>

      <ReportsStatCards stats={REPORTS_STATS} />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <div className="grid min-w-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
          {MINI_ANALYTICS_CARDS.slice(0, 2).map((card) => (
            <MiniAnalyticsCard key={card.id} data={card} />
          ))}
          <div className="sm:col-span-2">
            <MedicationComplianceMiniCard />
          </div>
          {MINI_ANALYTICS_CARDS.slice(2).map((card) => (
            <MiniAnalyticsCard key={card.id} data={card} />
          ))}
        </div>

        <div className="w-full lg:w-[380px] lg:shrink-0">
          <GenerateReportCard onGenerate={() => {}} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <OvertimeCostsCard />
        <ClientBehaviorTrendsCard />
        <StaffingShortagesCard />
        <PayrollSummariesCard />
        <OccupancyRatesCard />
      </div>

      <ReportLibraryTable data={REPORT_LIBRARY} onDownload={() => {}} onMore={() => {}} />
    </div>
  );
}
