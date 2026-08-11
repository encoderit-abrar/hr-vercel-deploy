"use client";

import { addDays, addWeeks, format, parseISO, subWeeks } from "date-fns";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import AttendanceFilters, {
  EMPTY_ATTENDANCE_FILTERS,
  type AttendanceFilterValues,
} from "./components/AttendanceFilters";
import AttendanceStatCards from "./components/AttendanceStatCards";
import AttendanceTable from "./components/AttendanceTable";
import ManualEntryModal, {
  type ManualEntryStepId,
} from "./components/form/ManualEntryModal";
import PendingApprovalsPanel, {
  type PendingApprovalItem,
} from "./components/PendingApprovalsPanel";
import { ATTENDANCE_RECORDS, ATTENDANCE_STATS, DEFAULT_RANGE_START, type AttendanceRecord } from "./data";
import {
  attendanceRecordToFormValues,
  createEmptyManualEntryFormValues,
  manualEntryFormValuesToAttendanceRecord,
  type ManualEntryFormValues,
} from "./manualEntryFormSchema";

interface EntryModalState {
  mode: "create" | "edit";
  defaultValues: ManualEntryFormValues;
  initialStep?: ManualEntryStepId;
  recordId?: string;
}

export default function AttendancePage() {
  const [rangeStart, setRangeStart] = useState(() => parseISO(DEFAULT_RANGE_START));
  const [filters, setFilters] = useState<AttendanceFilterValues>(EMPTY_ATTENDANCE_FILTERS);
  const [records, setRecords] = useState<AttendanceRecord[]>(ATTENDANCE_RECORDS);
  const [entryModal, setEntryModal] = useState<EntryModalState | null>(null);

  const rangeLabel = `${format(rangeStart, "MMM d")} - ${format(addDays(rangeStart, 7), "MMM d, yyyy")}`;

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchesResidence = filters.residence === "all" || record.residence === filters.residence;
      const matchesStaffType = filters.staffType === "all" || record.role === filters.staffType;
      const matchesGps = !filters.gpsVerifiedOnly || record.verification.includes("GPS");
      const matchesLate = !filters.lateOnly || record.clockInLabel.toLowerCase().includes("late");
      return matchesResidence && matchesStaffType && matchesGps && matchesLate;
    });
  }, [records, filters]);

  const pendingApprovals = useMemo<PendingApprovalItem[]>(() => {
    return records
      .map((record) => {
        const details = record.details as ManualEntryFormValues | undefined;
        return details?.approvalStatus === "Pending" ? { record, details } : null;
      })
      .filter((item): item is PendingApprovalItem => item !== null);
  }, [records]);

  const openCreateEntry = () => {
    setEntryModal({ mode: "create", defaultValues: createEmptyManualEntryFormValues() });
  };

  const openEditEntry = (record: AttendanceRecord) => {
    setEntryModal({
      mode: "edit",
      defaultValues: attendanceRecordToFormValues(record),
      recordId: record.id,
    });
  };

  const handleSaveEntry = (values: ManualEntryFormValues) => {
    if (!entryModal) return;
    const existing = entryModal.recordId
      ? records.find((r) => r.id === entryModal.recordId)
      : undefined;
    const updated = manualEntryFormValuesToAttendanceRecord(values, existing);

    setRecords((prev) =>
      existing
        ? prev.map((r) => (r.id === existing.id ? updated : r))
        : [updated, ...prev],
    );
  };

  const resolveApproval = (item: PendingApprovalItem, approvalStatus: "Approved" | "Rejected") => {
    const updatedDetails: ManualEntryFormValues = { ...item.details, approvalStatus };
    const updated = manualEntryFormValuesToAttendanceRecord(updatedDetails, item.record);
    setRecords((prev) => prev.map((r) => (r.id === item.record.id ? updated : r)));
  };

  const reviewApproval = (item: PendingApprovalItem) => {
    setEntryModal({
      mode: "edit",
      defaultValues: item.details,
      initialStep: "approval",
      recordId: item.record.id,
    });
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Attendance & Time Clock" wrap>
        <Button variant="admin" onClick={openCreateEntry}>
          <Plus size={16} />
          Manual Entry
        </Button>
        <Button variant="admin-outline" className="text-secondary">
          <ExportIcon size={16} />
          Export List
        </Button>
      </PageHeading>

      <AttendanceStatCards stats={ATTENDANCE_STATS} />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1">
          <AttendanceTable
            data={filteredRecords}
            onEdit={openEditEntry}
            onFlag={openEditEntry}
            filters={
              <AttendanceFilters
                value={filters}
                onChange={setFilters}
                rangeLabel={rangeLabel}
                rangeStart={rangeStart}
                onSelectDate={setRangeStart}
                onPrevRange={() => setRangeStart((prev) => subWeeks(prev, 1))}
                onNextRange={() => setRangeStart((prev) => addWeeks(prev, 1))}
              />
            }
          />
        </div>

        <div className="w-full lg:w-[320px] lg:shrink-0">
          <PendingApprovalsPanel
            items={pendingApprovals}
            onApprove={(item) => resolveApproval(item, "Approved")}
            onReject={(item) => resolveApproval(item, "Rejected")}
            onReview={reviewApproval}
          />
        </div>
      </div>

      <ManualEntryModal
        open={entryModal !== null}
        mode={entryModal?.mode ?? "create"}
        defaultValues={entryModal?.defaultValues ?? createEmptyManualEntryFormValues()}
        initialStep={entryModal?.initialStep}
        onOpenChange={(open) => {
          if (!open) setEntryModal(null);
        }}
        onSave={handleSaveEntry}
      />
    </div>
  );
}
