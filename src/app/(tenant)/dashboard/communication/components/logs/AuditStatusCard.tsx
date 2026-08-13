import { ShieldCheck } from "lucide-react";

import Card from "@/components/shared/Card";
import { Button } from "@/components/ui/button";

export default function AuditStatusCard({ summary }: { summary: string }) {
  return (
    <Card tone="success" padding="p-4" className="min-w-0 flex-1 gap-3">
      <div className="flex items-center gap-2.5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-success-bg text-success">
          <ShieldCheck size={17} />
        </span>
        <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Audit Status</span>
      </div>
      <p className="font-outfit text-[12.5px] font-semibold text-success">All communications audit-ready</p>
      <p className="font-outfit text-[12px] leading-relaxed text-muted-foreground">{summary}</p>
      <Button type="button" variant="admin-outline" className="mt-auto w-fit">
        Generate Audit Report
      </Button>
    </Card>
  );
}
