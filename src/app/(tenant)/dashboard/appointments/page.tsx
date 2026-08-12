"use client";

import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import AppointmentStatCards from "./components/AppointmentStatCards";
import AppointmentsTabBar from "./components/AppointmentsTabBar";
import AppointmentDetailModal from "./components/detail/AppointmentDetailModal";
import AppointmentFormModal from "./components/form/AppointmentFormModal";
import FamilyRequestsTable from "./components/FamilyRequestsTable";
import {
  APPOINTMENT_STATS,
  FAMILY_REQUESTS,
  type AppointmentTabId,
  type FamilyRequestEntry,
} from "./data";
import {
  appointmentToFormValues,
  createEmptyAppointmentFormValues,
  formValuesToAppointment,
  type AppointmentFormValues,
} from "./appointmentFormSchema";

interface FormModalState {
  mode: "create" | "edit";
  defaultValues: AppointmentFormValues;
  editingRequest?: FamilyRequestEntry;
}

export default function AppointmentsPage() {
  const [requests, setRequests] = useState<FamilyRequestEntry[]>(FAMILY_REQUESTS);
  const [activeTab, setActiveTab] = useState<AppointmentTabId>("pending");
  const [search, setSearch] = useState("");
  const [viewingRequest, setViewingRequest] = useState<FamilyRequestEntry | null>(null);
  const [formModal, setFormModal] = useState<FormModalState | null>(null);

  const visibleRequests = useMemo(() => {
    if (activeTab === "pending") {
      return requests.filter(
        (request) => request.status === "Pending" || request.status === "Reschedule Requested",
      );
    }
    if (activeTab === "completed") {
      return requests.filter(
        (request) => request.status === "Completed" || request.status === "Rejected" || request.status === "Cancelled",
      );
    }
    return requests;
  }, [requests, activeTab]);

  const handleApprove = (request: FamilyRequestEntry) => {
    setRequests((prev) =>
      prev.map((entry) =>
        entry.id === request.id ? { ...entry, status: "Approved", reviewedBy: "You" } : entry,
      ),
    );
  };

  const handleReject = (request: FamilyRequestEntry) => {
    setRequests((prev) =>
      prev.map((entry) => (entry.id === request.id ? { ...entry, status: "Rejected", reviewedBy: null } : entry)),
    );
  };

  const openCreate = () => {
    setFormModal({ mode: "create", defaultValues: createEmptyAppointmentFormValues() });
  };

  const openEdit = (request: FamilyRequestEntry) => {
    setFormModal({ mode: "edit", defaultValues: appointmentToFormValues(request), editingRequest: request });
  };

  const handleSaveAppointment = (values: AppointmentFormValues, existing?: FamilyRequestEntry) => {
    const updated = formValuesToAppointment(values, existing);
    setRequests((prev) =>
      existing ? prev.map((entry) => (entry.id === existing.id ? updated : entry)) : [updated, ...prev],
    );
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Family Appointments & Approvals">
        <Button variant="admin" onClick={openCreate}>
          <Plus size={16} />
          Create Appointment
        </Button>
        <Button variant="admin-outline" className="text-secondary">
          <ExportIcon size={16} />
          Export List
        </Button>
      </PageHeading>

      <AppointmentStatCards stats={APPOINTMENT_STATS} />

      <AppointmentsTabBar
        value={activeTab}
        onValueChange={setActiveTab}
        search={search}
        onSearchChange={setSearch}
        onOpenFilters={() => {}}
      />

      <FamilyRequestsTable
        data={visibleRequests}
        totalCount={requests.length}
        search={search}
        onView={setViewingRequest}
        onApprove={handleApprove}
        onReject={handleReject}
      />

      <AppointmentDetailModal
        request={viewingRequest}
        onOpenChange={(open) => {
          if (!open) setViewingRequest(null);
        }}
        onApprove={handleApprove}
        onReject={handleReject}
        onEdit={(request) => {
          setViewingRequest(null);
          openEdit(request);
        }}
      />

      <AppointmentFormModal
        open={formModal !== null}
        onOpenChange={(open) => {
          if (!open) setFormModal(null);
        }}
        mode={formModal?.mode ?? "create"}
        defaultValues={formModal?.defaultValues ?? createEmptyAppointmentFormValues()}
        editingRequest={formModal?.editingRequest}
        onSave={handleSaveAppointment}
      />
    </div>
  );
}
