import { ArrowRight, Download, FileText } from "lucide-react";

import Card from "@/components/shared/Card";
import type { ComplianceReport } from "../data";

export interface ReportsExportsCardProps {
  reports: ComplianceReport[];
  onViewAll: () => void;
  onDownload: (report: ComplianceReport) => void;
}

export default function ReportsExportsCard({ reports, onViewAll, onDownload }: ReportsExportsCardProps) {
  return (
    <Card padding="p-0" className="flex min-w-0 flex-1 flex-col gap-0">
      <div className="flex items-center gap-2.5 border-b border-border p-4">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-secondary/10 text-secondary">
          <FileText size={15} />
        </span>
        <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Reports & Exports</span>
      </div>

      <div className="flex flex-1 flex-col divide-y divide-border">
        {reports.map((report) => (
          <div key={report.id} className="flex items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-[8px] bg-muted text-muted-foreground">
                <FileText size={13} />
              </span>
              <div className="flex min-w-0 flex-col">
                <span className="truncate font-outfit text-[12.5px] font-semibold text-primary-navy-dark">
                  {report.name}
                </span>
                <span className="font-outfit text-[11px] text-muted-foreground">{report.generatedDate}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onDownload(report)}
              aria-label={`Download ${report.name}`}
              className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Download size={14} />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onViewAll}
        className="flex items-center justify-center gap-1.5 border-t border-border py-2.5 font-outfit text-[12.5px] font-semibold text-secondary transition-colors hover:bg-muted"
      >
        View All Reports
        <ArrowRight size={13} />
      </button>
    </Card>
  );
}
