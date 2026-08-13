"use client";

import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import ClientActivityRegistryTable from "./components/ClientActivityRegistryTable";
import DailyActivityStatCards from "./components/DailyActivityStatCards";
import DailyActivityTabBar from "./components/DailyActivityTabBar";
import ActivityDetailModal from "./components/detail/ActivityDetailModal";
import ActivityFormModal from "./components/form/ActivityFormModal";
import { ACTIVITY_ENTRIES, DAILY_ACTIVITY_STATS, type ActivityEntry } from "./data";
import {
  activityToFormValues,
  createEmptyActivityFormValues,
  formValuesToActivity,
  type ActivityFormValues,
} from "./activityFormSchema";

interface FormModalState {
  mode: "create" | "edit";
  defaultValues: ActivityFormValues;
  editingActivity?: ActivityEntry;
}

export default function DailyActivityPage() {
  const [activities, setActivities] = useState<ActivityEntry[]>(ACTIVITY_ENTRIES);
  const [search, setSearch] = useState("");
  const [clientFilter, setClientFilter] = useState("all");
  const [staffFilter, setStaffFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [dateRangeFilter, setDateRangeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewingActivity, setViewingActivity] = useState<ActivityEntry | null>(null);
  const [formModal, setFormModal] = useState<FormModalState | null>(null);

  const filteredActivities = useMemo(() => {
    const query = search.trim().toLowerCase();
    return activities.filter((activity) => {
      const matchesSearch =
        !query ||
        activity.clientName.toLowerCase().includes(query) ||
        activity.description.toLowerCase().includes(query) ||
        activity.recordedByName.toLowerCase().includes(query);
      const matchesClient = clientFilter === "all" || activity.clientName === clientFilter;
      const matchesStaff = staffFilter === "all" || activity.recordedByName === staffFilter;
      const matchesType = typeFilter === "all" || activity.type === typeFilter;
      const matchesStatus = statusFilter === "all" || activity.status === statusFilter;
      return matchesSearch && matchesClient && matchesStaff && matchesType && matchesStatus;
    });
  }, [activities, search, clientFilter, staffFilter, typeFilter, statusFilter]);

  const pendingReviewCount = useMemo(
    () => activities.filter((activity) => activity.status === "Pending Review").length,
    [activities],
  );

  const openCreate = () => {
    setFormModal({ mode: "create", defaultValues: createEmptyActivityFormValues() });
  };

  const openEdit = (activity: ActivityEntry) => {
    setFormModal({ mode: "edit", defaultValues: activityToFormValues(activity), editingActivity: activity });
  };

  const handleSave = (values: ActivityFormValues, existing?: ActivityEntry) => {
    const updated = formValuesToActivity(values, existing);
    setActivities((prev) =>
      existing ? prev.map((entry) => (entry.id === existing.id ? updated : entry)) : [updated, ...prev],
    );
  };

  const handleDelete = (activity: ActivityEntry) => {
    setActivities((prev) => prev.filter((entry) => entry.id !== activity.id));
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Daily Activity">
        <Button variant="admin" onClick={openCreate}>
          <Plus size={16} />
          Add Activity
        </Button>
        <Button variant="admin-outline" className="text-secondary">
          <ExportIcon size={16} />
          Export Activity
        </Button>
      </PageHeading>

      <DailyActivityStatCards stats={DAILY_ACTIVITY_STATS} />

      <DailyActivityTabBar
        search={search}
        onSearchChange={setSearch}
        clientFilter={clientFilter}
        onClientFilterChange={setClientFilter}
        staffFilter={staffFilter}
        onStaffFilterChange={setStaffFilter}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        dateRangeFilter={dateRangeFilter}
        onDateRangeFilterChange={setDateRangeFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />

      <ClientActivityRegistryTable
        data={filteredActivities}
        pendingReviewCount={pendingReviewCount}
        onView={setViewingActivity}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      <ActivityDetailModal
        activity={viewingActivity}
        onOpenChange={(open) => {
          if (!open) setViewingActivity(null);
        }}
        onEdit={(activity) => {
          setViewingActivity(null);
          openEdit(activity);
        }}
      />

      <ActivityFormModal
        open={formModal !== null}
        onOpenChange={(open) => {
          if (!open) setFormModal(null);
        }}
        mode={formModal?.mode ?? "create"}
        defaultValues={formModal?.defaultValues ?? createEmptyActivityFormValues()}
        editingActivity={formModal?.editingActivity}
        onSave={handleSave}
      />
    </div>
  );
}
