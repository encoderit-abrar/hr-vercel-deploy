"use client";

import { Syringe } from "lucide-react";
import { useMemo, useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import DueNowCard from "./components/DueNowCard";
import RecordAdministrationModal from "./components/form/RecordAdministrationModal";
import MedicationFilters, {
  EMPTY_MEDICATION_FILTERS,
  type MedicationFilterValues,
} from "./components/MedicationFilters";
import MedicationStatCards from "./components/MedicationStatCards";
import MedicationTable from "./components/MedicationTable";
import MissedOverdueCard from "./components/MissedOverdueCard";
import {
  DUE_NOW_ITEMS,
  MAR_ENTRIES,
  MEDICATION_STATS,
  MISSED_OVERDUE_ITEMS,
  PRN_ENTRIES,
  type MedicationEntry,
  type MedicationRecordType,
} from "./data";
import {
  createEmptyRecordAdministrationFormValues,
  medicationEntryToFormValues,
  recordAdministrationFormValuesToMedicationEntry,
  type RecordAdministrationFormValues,
} from "./recordAdministrationFormSchema";

function filterEntries(
  entries: MedicationEntry[],
  query: string,
  filters: MedicationFilterValues,
) {
  return entries.filter((entry) => {
    const matchesQuery =
      !query ||
      entry.residentName.toLowerCase().includes(query) ||
      entry.medication.toLowerCase().includes(query);
    const matchesResidence =
      filters.residence === "all" || entry.residence === filters.residence;
    const matchesResident =
      filters.resident === "all" || entry.residentName === filters.resident;
    const matchesMedication =
      filters.medicationType === "all" ||
      entry.medication === filters.medicationType;
    const matchesStatus =
      filters.status === "all" || entry.status === filters.status;
    return (
      matchesQuery &&
      matchesResidence &&
      matchesResident &&
      matchesMedication &&
      matchesStatus
    );
  });
}

export default function MedicationPage() {
  const [searchInput, setSearchInput] = useState("");
  const [filters, setFilters] = useState<MedicationFilterValues>(
    EMPTY_MEDICATION_FILTERS,
  );
  const debouncedSearch = useDebouncedValue(searchInput, 250);
  const [activeTab, setActiveTab] = useState<"mar" | "prn">("mar");

  const [marEntries, setMarEntries] = useState<MedicationEntry[]>(MAR_ENTRIES);
  const [prnEntries, setPrnEntries] = useState<MedicationEntry[]>(PRN_ENTRIES);

  const [entryModalOpen, setEntryModalOpen] = useState(false);
  const [entryModalMode, setEntryModalMode] = useState<"create" | "edit">(
    "create",
  );
  const [editingEntry, setEditingEntry] = useState<MedicationEntry | undefined>(
    undefined,
  );
  const [entryDefaultValues, setEntryDefaultValues] =
    useState<RecordAdministrationFormValues>(
      createEmptyRecordAdministrationFormValues("MAR"),
    );

  const query = debouncedSearch.trim().toLowerCase();
  const filteredMar = useMemo(
    () => filterEntries(marEntries, query, filters),
    [marEntries, query, filters],
  );
  const filteredPrn = useMemo(
    () => filterEntries(prnEntries, query, filters),
    [prnEntries, query, filters],
  );

  const openCreateModal = () => {
    const recordType: MedicationRecordType =
      activeTab === "prn" ? "PRN" : "MAR";
    setEntryModalMode("create");
    setEditingEntry(undefined);
    setEntryDefaultValues(
      createEmptyRecordAdministrationFormValues(recordType),
    );
    setEntryModalOpen(true);
  };

  const openEditModal = (entry: MedicationEntry) => {
    setEntryModalMode("edit");
    setEditingEntry(entry);
    setEntryDefaultValues(medicationEntryToFormValues(entry));
    setEntryModalOpen(true);
  };

  const handleSaveEntry = (
    values: RecordAdministrationFormValues,
    existing?: MedicationEntry,
  ) => {
    const entry = recordAdministrationFormValuesToMedicationEntry(
      values,
      existing,
    );

    if (existing) {
      setMarEntries((prev) => prev.filter((e) => e.id !== existing.id));
      setPrnEntries((prev) => prev.filter((e) => e.id !== existing.id));
    }

    if (entry.recordType === "MAR") {
      setMarEntries((prev) => [entry, ...prev]);
    } else {
      setPrnEntries((prev) => [entry, ...prev]);
    }
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Medication Administration Record (MAR)" wrap>
        <Button variant="admin" onClick={openCreateModal}>
          <Syringe size={16} />
          Record Administration
        </Button>
        <Button variant="admin-outline" className="text-secondary">
          <ExportIcon size={16} />
          Export MAR
        </Button>
      </PageHeading>

      <MedicationStatCards stats={MEDICATION_STATS} />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1">
          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(value as "mar" | "prn")}
          >
            <TabsList className="mb-3.5 h-auto gap-1 rounded-[12px] bg-muted p-1.5">
              <TabsTrigger
                value="mar"
                className="group gap-2 rounded-[9px] px-5 py-3.5 text-[13.5px] font-semibold text-muted-foreground hover:text-foreground data-active:bg-primary data-active:text-primary-foreground data-active:shadow-[0px_2px_6px_0px_rgba(30,58,95,0.25)]"
              >
                MAR
                <span className="rounded-full bg-foreground/10 px-2 py-0.5 text-[11px] font-bold group-data-active:bg-white/25 group-data-active:text-primary-foreground">
                  {filteredMar.length}
                </span>
              </TabsTrigger>
              <TabsTrigger
                value="prn"
                className="group gap-2 rounded-[9px] px-5 py-3.5 text-[13.5px] font-semibold text-muted-foreground hover:text-foreground data-active:bg-primary data-active:text-primary-foreground data-active:shadow-[0px_2px_6px_0px_rgba(30,58,95,0.25)]"
              >
                PRN
                <span className="rounded-full bg-foreground/10 px-2 py-0.5 text-[11px] font-bold group-data-active:bg-white/25 group-data-active:text-primary-foreground">
                  {filteredPrn.length}
                </span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="mar">
              <MedicationTable
                title="MAR Administration Registry"
                badgeLabel={`${filteredMar.length} scheduled`}
                data={filteredMar}
                onView={openEditModal}
                search={{ value: searchInput, onChange: setSearchInput }}
                filters={
                  <MedicationFilters value={filters} onChange={setFilters} />
                }
              />
            </TabsContent>

            <TabsContent value="prn">
              <MedicationTable
                title="PRN Medication Registry"
                badgeLabel={`${filteredPrn.length} recorded`}
                data={filteredPrn}
                onView={openEditModal}
                search={{ value: searchInput, onChange: setSearchInput }}
                filters={
                  <MedicationFilters value={filters} onChange={setFilters} />
                }
              />
            </TabsContent>
          </Tabs>
        </div>

        <div className="flex w-full flex-col gap-4 lg:w-[320px] lg:shrink-0">
          <DueNowCard items={DUE_NOW_ITEMS} />
          <MissedOverdueCard items={MISSED_OVERDUE_ITEMS} />
        </div>
      </div>

      <RecordAdministrationModal
        open={entryModalOpen}
        onOpenChange={setEntryModalOpen}
        mode={entryModalMode}
        defaultValues={entryDefaultValues}
        editingEntry={editingEntry}
        onSave={handleSaveEntry}
      />
    </div>
  );
}
