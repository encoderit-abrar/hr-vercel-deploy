import { FileSpreadsheet, FileText, Table2 } from "lucide-react";

import Card from "@/components/shared/Card";
import { Button } from "@/components/ui/button";

export interface ExportPayrollDataCardProps {
  nextExportLabel: string;
  onExport: (format: "pdf" | "csv" | "excel") => void;
  onManageExports: () => void;
}

export default function ExportPayrollDataCard({
  nextExportLabel,
  onExport,
  onManageExports,
}: ExportPayrollDataCardProps) {
  return (
    <Card padding="p-0" className="gap-0">
      <div className="border-b border-border p-4">
        <h3 className="font-outfit text-[14px] font-bold text-primary-navy-dark">Export Payroll Data</h3>
        <p className="font-outfit text-[12px] text-muted-foreground">Download payroll data in your preferred format.</p>
      </div>

      <div className="flex flex-col gap-2.5 p-4">
        <Button type="button" variant="admin-outline" className="justify-start" onClick={() => onExport("pdf")}>
          <FileText size={15} className="text-critical" />
          Export PDF
        </Button>
        <Button type="button" variant="admin-outline" className="justify-start" onClick={() => onExport("csv")}>
          <Table2 size={15} className="text-success" />
          Export CSV
        </Button>
        <Button type="button" variant="admin-outline" className="justify-start" onClick={() => onExport("excel")}>
          <FileSpreadsheet size={15} className="text-secondary" />
          Export Excel
        </Button>

        <div className="mt-1.5 flex items-center justify-between rounded-[11px] border border-border bg-muted/40 p-3">
          <div className="flex flex-col">
            <span className="font-outfit text-[11.5px] text-muted-foreground">Next Export</span>
            <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">{nextExportLabel}</span>
          </div>
          <button
            type="button"
            onClick={onManageExports}
            className="shrink-0 font-outfit text-[12.5px] font-semibold text-secondary hover:underline"
          >
            Manage
          </button>
        </div>
      </div>
    </Card>
  );
}
