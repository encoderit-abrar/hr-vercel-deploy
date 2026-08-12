"use client";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import ExpenseBreakdownCard from "./components/ExpenseBreakdownCard";
import ExportPayrollDataCard from "./components/ExportPayrollDataCard";
import PayPeriodCalendarCard from "./components/PayPeriodCalendarCard";
import PayrollCostTrendCard from "./components/PayrollCostTrendCard";
import PayrollRunSummaryCard from "./components/PayrollRunSummaryCard";
import PayrollStatCards from "./components/PayrollStatCards";
import PayrollSummaryTable from "./components/PayrollSummaryTable";
import QuickActionsCard from "./components/QuickActionsCard";
import UpcomingApprovalsCard from "./components/UpcomingApprovalsCard";
import {
  APPROVAL_EXCEPTIONS,
  EXPENSE_BREAKDOWN,
  NEXT_EXPORT_LABEL,
  PAY_PERIOD_RANGE,
  PAYROLL_COST_TREND,
  PAYROLL_RUN_SUMMARY,
  PAYROLL_STATS,
  PAYROLL_SUMMARY_ROWS,
} from "./data";

export default function FinancePage() {
  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Finance & Payroll">
        <Button variant="admin-outline" className="text-secondary">
          <ExportIcon size={16} />
          Export
        </Button>
      </PageHeading>

      <PayrollStatCards stats={PAYROLL_STATS} />

      <PayrollSummaryTable
        data={PAYROLL_SUMMARY_ROWS}
        payPeriodLabel={PAYROLL_STATS.payPeriodLabel}
        onViewDetails={() => {}}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <PayrollCostTrendCard
          data={PAYROLL_COST_TREND}
          currentLabel="$124.9K"
          trend="8.1%"
          onViewFullAnalytics={() => {}}
        />
        <PayrollRunSummaryCard summary={PAYROLL_RUN_SUMMARY} onViewReport={() => {}} />
        <PayPeriodCalendarCard
          rangeStart={PAY_PERIOD_RANGE.start}
          rangeEnd={PAY_PERIOD_RANGE.end}
          payDate={PAY_PERIOD_RANGE.payDate}
        />
        <ExpenseBreakdownCard categories={EXPENSE_BREAKDOWN} onViewReport={() => {}} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <UpcomingApprovalsCard items={APPROVAL_EXCEPTIONS} onSelectItem={() => {}} onViewAll={() => {}} />
        <QuickActionsCard onSelectAction={() => {}} />
        <ExportPayrollDataCard
          nextExportLabel={NEXT_EXPORT_LABEL}
          onExport={() => {}}
          onManageExports={() => {}}
        />
      </div>
    </div>
  );
}
