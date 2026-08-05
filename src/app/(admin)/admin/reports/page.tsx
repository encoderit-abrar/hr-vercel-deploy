"use client";

import { useState } from "react";

import PageHeading from "@/components/shared/PageHeading";
import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import ReportStatsRow from "./components/ReportStatsRow";
import TenantPerformanceTable from "./components/TenantPerformanceTable";
import TenantPerformanceViewModal from "./components/TenantPerformanceViewModal";
import { INITIAL_TENANT_PERFORMANCE, type TenantPerformanceRow } from "./data";

export default function AdminReportsPage() {
  const [rows, setRows] = useState<TenantPerformanceRow[]>(
    INITIAL_TENANT_PERFORMANCE,
  );
  const [viewingRow, setViewingRow] = useState<TenantPerformanceRow | null>(null);
  const [deletingRow, setDeletingRow] = useState<TenantPerformanceRow | null>(null);

  const handleConfirmDelete = () => {
    if (!deletingRow) return;
    setRows((prev) => prev.filter((existing) => existing.id !== deletingRow.id));
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Reports & Analytics" />

      <ReportStatsRow />

      <TenantPerformanceTable
        data={rows}
        onView={setViewingRow}
        onDelete={setDeletingRow}
      />

      <TenantPerformanceViewModal
        open={viewingRow !== null}
        onOpenChange={(open) => {
          if (!open) setViewingRow(null);
        }}
        row={viewingRow ?? undefined}
      />

      <ConfirmDialog
        open={deletingRow !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingRow(null);
        }}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title={`Remove ${deletingRow?.organization ?? "this tenant"} from the report?`}
        description="This will remove the tenant from this performance report. This action cannot be undone."
        confirmLabel="Remove"
      />
    </div>
  );
}
