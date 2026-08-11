"use client";

import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

import PageHeading from "@/components/shared/PageHeading";
import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import { Button } from "@/components/ui/button";
import StaffDetailModal from "./components/detail/StaffDetailModal";
import StaffFormModal from "./components/form/StaffFormModal";
import StaffTable from "./components/StaffTable";
import { getStaff, type StaffDirectoryRow } from "./data";
import { staffFormValuesToDirectoryRow, type StaffFormValues } from "./formSchema";

export default function StaffPage() {
  const [staff, setStaff] = useState<StaffDirectoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingStaff, setDeletingStaff] = useState<StaffDirectoryRow | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [viewingStaff, setViewingStaff] = useState<StaffDirectoryRow | null>(null);

  useEffect(() => {
    let cancelled = false;

    getStaff().then((result) => {
      if (cancelled) return;
      setStaff(result);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleConfirmDelete = () => {
    if (!deletingStaff) return;
    setStaff((prev) => prev.filter((existing) => existing.id !== deletingStaff.id));
  };

  const handleCreateStaff = (values: StaffFormValues) => {
    setStaff((prev) => [staffFormValuesToDirectoryRow(values), ...prev]);
  };

  const handleSaveStaff = (values: StaffFormValues, original: StaffDirectoryRow) => {
    const updated = staffFormValuesToDirectoryRow(values, original);
    setStaff((prev) =>
      prev.map((existing) => (existing.id === original.id ? updated : existing)),
    );
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Staff Directory">
        <Button variant="admin" onClick={() => setCreateOpen(true)}>
          <Plus size={16} />
          Add New Staff
        </Button>
      </PageHeading>

      <StaffTable
        data={staff}
        loading={loading}
        onView={(row) => setViewingStaff(row)}
        onEdit={(row) => setViewingStaff(row)}
        onDelete={setDeletingStaff}
      />

      <ConfirmDialog
        open={deletingStaff !== null}
        onOpenChange={(open) => {
          if (!open) setDeletingStaff(null);
        }}
        onConfirm={handleConfirmDelete}
        tone="danger"
        title={`Delete ${deletingStaff?.name ?? "this staff member"}?`}
        description="This will permanently remove this staff record, including their schedule, certifications, and training history. This action cannot be undone."
        confirmLabel="Delete Staff"
      />

      <StaffFormModal
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreateStaff={handleCreateStaff}
      />

      <StaffDetailModal
        staff={viewingStaff}
        onOpenChange={(open) => {
          if (!open) setViewingStaff(null);
        }}
        onSave={handleSaveStaff}
      />
    </div>
  );
}
