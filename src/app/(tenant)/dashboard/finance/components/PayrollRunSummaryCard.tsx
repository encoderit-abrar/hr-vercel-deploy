import Card from "@/components/shared/Card";
import { Button } from "@/components/ui/button";
import type { PayrollRunSummary } from "../data";

function SummaryRow({
  label,
  value,
  valueClassName,
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-border py-2.5 last:border-b-0">
      <span className="font-outfit text-[12.5px] text-muted-foreground">{label}</span>
      <span className={`font-outfit text-[13px] font-semibold text-primary-navy-dark ${valueClassName ?? ""}`}>
        {value}
      </span>
    </div>
  );
}

export interface PayrollRunSummaryCardProps {
  summary: PayrollRunSummary;
  onViewReport: () => void;
}

export default function PayrollRunSummaryCard({ summary, onViewReport }: PayrollRunSummaryCardProps) {
  return (
    <Card padding="p-0" className="gap-0">
      <div className="border-b border-border p-4">
        <h3 className="font-outfit text-[14px] font-bold text-primary-navy-dark">Payroll Run Summary</h3>
        <p className="font-outfit text-[12px] text-muted-foreground">Current processing run</p>
      </div>

      <div className="flex flex-col px-4">
        <SummaryRow label="Pay Period" value={summary.payPeriod} />
        <SummaryRow label="Processing Started" value={summary.processingStarted} />
        <SummaryRow label="Total Staff" value={String(summary.totalStaff)} />
        <SummaryRow label="Total Hours" value={summary.totalHours} />
        <SummaryRow label="Gross Payroll" value={summary.grossPayroll} />
        <SummaryRow label="Total Deductions" value={summary.totalDeductions} valueClassName="text-critical" />
        <div className="flex items-center justify-between py-3">
          <span className="font-outfit text-[13px] font-semibold text-muted-foreground">Net Payroll</span>
          <span className="font-outfit text-[16px] font-bold text-secondary">{summary.netPayroll}</span>
        </div>
      </div>

      <div className="p-4 pt-0">
        <Button type="button" variant="admin-outline" className="w-full" onClick={onViewReport}>
          View Payroll Report
        </Button>
      </div>
    </Card>
  );
}
