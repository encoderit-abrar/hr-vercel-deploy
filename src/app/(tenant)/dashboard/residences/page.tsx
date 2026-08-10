"use client";

import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import ResidenceDetailModal from "./components/ResidenceDetailModal";
import ResidenceFormModal from "./components/form/ResidenceFormModal";
import ResidencesTable from "./components/ResidencesTable";
import { getResidences, type ResidenceSummary } from "./data";

interface FormModalState {
  mode: "create" | "edit";
  residence?: ResidenceSummary;
}

export default function ResidencesPage() {
  const [residences, setResidences] = useState<ResidenceSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewingId, setViewingId] = useState<string | null>(null);
  const [formModal, setFormModal] = useState<FormModalState | null>(null);

  useEffect(() => {
    let cancelled = false;

    getResidences().then((result) => {
      if (cancelled) return;
      setResidences(result);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmitResidence = (
    residence: ResidenceSummary,
    mode: "create" | "edit",
  ) => {
    setResidences((prev) =>
      mode === "edit"
        ? prev.map((existing) =>
            existing.id === residence.id ? residence : existing,
          )
        : [residence, ...prev],
    );
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Residences Management">
        <Button
          variant="admin"
          onClick={() => setFormModal({ mode: "create" })}
        >
          <Plus size={16} />
          Add Residence
        </Button>
        <Button variant="admin-outline" className={"text-secondary"}>
          <ExportIcon size={16} />
          Export List
        </Button>
      </PageHeading>

      <ResidencesTable
        data={residences}
        loading={loading}
        onView={(residence) => setViewingId(residence.id)}
        onEdit={(residence) => setFormModal({ mode: "edit", residence })}
      />

      <ResidenceDetailModal
        residenceId={viewingId}
        onOpenChange={(open) => {
          if (!open) setViewingId(null);
        }}
      />

      <ResidenceFormModal
        open={formModal !== null}
        onOpenChange={(open) => {
          if (!open) setFormModal(null);
        }}
        mode={formModal?.mode ?? "create"}
        residence={formModal?.residence}
        onSubmitResidence={handleSubmitResidence}
      />
    </div>
  );
}
