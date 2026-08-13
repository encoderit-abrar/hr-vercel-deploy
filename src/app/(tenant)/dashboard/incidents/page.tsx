"use client";

import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import CriticalWatchlistCard from "./components/CriticalWatchlistCard";
import IncidentDetailModal from "./components/detail/IncidentDetailModal";
import IncidentFormModal from "./components/form/IncidentFormModal";
import IncidentsTabBar from "./components/IncidentsTabBar";
import IncidentsTable from "./components/IncidentsTable";
import IncidentStatCards from "./components/IncidentStatCards";
import InvestigationQueueCard from "./components/InvestigationQueueCard";
import {
  CRITICAL_WATCHLIST,
  INCIDENT_ENTRIES,
  INCIDENT_STATS,
  INVESTIGATION_QUEUE,
  INVESTIGATION_QUEUE_STATS,
  type IncidentEntry,
  type IncidentTabId,
} from "./data";
import {
  createEmptyIncidentFormValues,
  incidentToFormValues,
  formValuesToIncident,
  type IncidentFormValues,
} from "./incidentFormSchema";

interface FormModalState {
  mode: "create" | "edit";
  defaultValues: IncidentFormValues;
  editingIncident?: IncidentEntry;
}

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState<IncidentEntry[]>(INCIDENT_ENTRIES);
  const [activeTab, setActiveTab] = useState<IncidentTabId>("all");
  const [search, setSearch] = useState("");
  const [viewingIncident, setViewingIncident] = useState<IncidentEntry | null>(null);
  const [formModal, setFormModal] = useState<FormModalState | null>(null);

  const visibleIncidents = useMemo(() => {
    if (activeTab === "mine") {
      return incidents.filter((incident) => incident.supervisorStatus !== "Approved");
    }
    return incidents;
  }, [incidents, activeTab]);

  const openCreate = () => {
    setFormModal({ mode: "create", defaultValues: createEmptyIncidentFormValues() });
  };

  const openEdit = (incident: IncidentEntry) => {
    setFormModal({ mode: "edit", defaultValues: incidentToFormValues(incident), editingIncident: incident });
  };

  const handleSave = (values: IncidentFormValues, existing?: IncidentEntry) => {
    const updated = formValuesToIncident(values, existing);
    setIncidents((prev) =>
      existing ? prev.map((entry) => (entry.id === existing.id ? updated : entry)) : [updated, ...prev],
    );
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Incident Reports">
        <Button variant="admin" onClick={openCreate}>
          <Plus size={16} />
          Add Incident
        </Button>
        <Button variant="admin-outline" className="text-secondary">
          <ExportIcon size={16} />
          Export List
        </Button>
      </PageHeading>

      <IncidentStatCards stats={INCIDENT_STATS} />

      <IncidentsTabBar
        value={activeTab}
        onValueChange={setActiveTab}
        search={search}
        onSearchChange={setSearch}
        onOpenFilters={() => {}}
      />

      <div className="grid grid-cols-1 items-start gap-[15px] lg:grid-cols-[1fr_300px]">
        <IncidentsTable
          data={visibleIncidents}
          totalCount={incidents.length}
          search={search}
          onView={setViewingIncident}
          onEdit={openEdit}
          onDelete={() => {}}
        />

        <div className="flex flex-col gap-[15px]">
          <CriticalWatchlistCard items={CRITICAL_WATCHLIST} />
          <InvestigationQueueCard
            items={INVESTIGATION_QUEUE}
            pendingReview={INVESTIGATION_QUEUE_STATS.pendingReview}
            openInvestigations={INVESTIGATION_QUEUE_STATS.openInvestigations}
            onViewQueue={() => {}}
          />
        </div>
      </div>

      <IncidentDetailModal
        incident={viewingIncident}
        onOpenChange={(open) => {
          if (!open) setViewingIncident(null);
        }}
        onEdit={(incident) => {
          setViewingIncident(null);
          openEdit(incident);
        }}
      />

      <IncidentFormModal
        open={formModal !== null}
        onOpenChange={(open) => {
          if (!open) setFormModal(null);
        }}
        mode={formModal?.mode ?? "create"}
        defaultValues={formModal?.defaultValues ?? createEmptyIncidentFormValues()}
        editingIncident={formModal?.editingIncident}
        onSave={handleSave}
      />
    </div>
  );
}
