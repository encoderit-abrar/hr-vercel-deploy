"use client";

import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

import ExportIcon from "@/components/icons/ExportIcon";
import PageHeading from "@/components/shared/PageHeading";
import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import { Button } from "@/components/ui/button";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import CurrentHandoverCard from "./components/CurrentHandoverCard";
import DailyLogFilters, {
  EMPTY_DAILY_LOG_FILTERS,
  type DailyLogFilterValues,
} from "./components/DailyLogFilters";
import DailyLogStatCards from "./components/DailyLogStatCards";
import DailyLogTable from "./components/DailyLogTable";
import DailyLogDetailModal from "./components/detail/DailyLogDetailModal";
import ShiftHandoverDetailModal from "./components/detail/ShiftHandoverDetailModal";
import LogEntryModal from "./components/form/LogEntryModal";
import PriorityNotesCard from "./components/PriorityNotesCard";
import {
  CURRENT_HANDOVER,
  DAILY_LOG_ENTRIES,
  DAILY_LOG_STATS,
  PRIORITY_NOTES,
  type DailyLogEntry,
  type HandoverAlert,
  type PriorityNote,
} from "./data";
import {
  logEntryFormValuesToDailyLogEntry,
  logEntryFormValuesToHandoverAlert,
  logEntryFormValuesToPriorityNote,
  type LogEntryFormValues,
} from "./logEntryFormSchema";

export default function DailyLogsPage() {
  const [searchInput, setSearchInput] = useState("");
  const [filters, setFilters] = useState<DailyLogFilterValues>(EMPTY_DAILY_LOG_FILTERS);
  const debouncedSearch = useDebouncedValue(searchInput, 250);

  const [entries, setEntries] = useState<DailyLogEntry[]>(DAILY_LOG_ENTRIES);
  const [currentHandover, setCurrentHandover] = useState<HandoverAlert>(CURRENT_HANDOVER);
  const [priorityNotes, setPriorityNotes] = useState<PriorityNote[]>(PRIORITY_NOTES);
  const [stats, setStats] = useState(DAILY_LOG_STATS);
  const [entryModalOpen, setEntryModalOpen] = useState(false);
  const [viewingEntry, setViewingEntry] = useState<DailyLogEntry | null>(null);
  const [viewingHandover, setViewingHandover] = useState<HandoverAlert | null>(null);
  const [acknowledgeConfirmOpen, setAcknowledgeConfirmOpen] = useState(false);

  const filteredEntries = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesQuery =
        !query ||
        entry.residentName.toLowerCase().includes(query) ||
        entry.residence.toLowerCase().includes(query) ||
        entry.logType.toLowerCase().includes(query);
      const matchesResidence = filters.residence === "all" || entry.residence === filters.residence;
      const matchesShift = filters.shift === "all" || entry.shift === filters.shift;
      const matchesStatus = filters.status === "all" || entry.status === filters.status;
      return matchesQuery && matchesResidence && matchesShift && matchesStatus;
    });
  }, [entries, debouncedSearch, filters]);

  const handleSaveEntry = (values: LogEntryFormValues) => {
    const flaggedNote = logEntryFormValuesToPriorityNote(values);

    if (values.recordType === "Daily Log") {
      const entry = logEntryFormValuesToDailyLogEntry(values);
      setEntries((prev) => [entry, ...prev]);
      setStats((prev) => ({
        ...prev,
        logsToday: prev.logsToday + 1,
        draftLogs: entry.status === "Draft" ? prev.draftLogs + 1 : prev.draftLogs,
        flaggedNotes: flaggedNote ? prev.flaggedNotes + 1 : prev.flaggedNotes,
      }));
    } else {
      setCurrentHandover(logEntryFormValuesToHandoverAlert(values));
      setStats((prev) => ({
        ...prev,
        activeHandovers: prev.activeHandovers + 1,
        flaggedNotes: flaggedNote ? prev.flaggedNotes + 1 : prev.flaggedNotes,
      }));
    }

    if (flaggedNote) {
      setPriorityNotes((prev) => [flaggedNote, ...prev]);
    }
  };

  const handleUpdateEntry = (values: LogEntryFormValues, original: DailyLogEntry) => {
    const updated = logEntryFormValuesToDailyLogEntry(values, original);
    setEntries((prev) => prev.map((e) => (e.id === original.id ? updated : e)));
  };

  const handleAcknowledgeHandover = () => {
    setCurrentHandover((prev) => ({ ...prev, status: "Acknowledged" }));
  };

  const handleUpdateHandover = (
    values: LogEntryFormValues,
    original: HandoverAlert,
    acknowledge?: boolean,
  ) => {
    const updated = logEntryFormValuesToHandoverAlert(values, original);
    setCurrentHandover(acknowledge ? { ...updated, status: "Acknowledged" } : updated);
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Daily Logs & Shift Handover" wrap>
        <Button variant="admin" onClick={() => setEntryModalOpen(true)}>
          <Plus size={16} />
          New Log Entry
        </Button>
        <Button variant="admin-outline" className="text-secondary">
          <ExportIcon size={16} />
          Export List
        </Button>
      </PageHeading>

      <DailyLogStatCards stats={stats} />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1">
          <DailyLogTable
            data={filteredEntries}
            onView={setViewingEntry}
            search={{
              value: searchInput,
              onChange: setSearchInput,
            }}
            filters={<DailyLogFilters value={filters} onChange={setFilters} />}
          />
        </div>

        <div className="flex w-full flex-col gap-4 lg:w-[320px] lg:shrink-0">
          <CurrentHandoverCard
            handover={currentHandover}
            onAcknowledge={() => setAcknowledgeConfirmOpen(true)}
            onViewDetails={() => setViewingHandover(currentHandover)}
          />
          <PriorityNotesCard notes={priorityNotes} />
        </div>
      </div>

      <LogEntryModal
        open={entryModalOpen}
        onOpenChange={setEntryModalOpen}
        onSave={handleSaveEntry}
      />

      <DailyLogDetailModal
        entry={viewingEntry}
        onOpenChange={(open) => {
          if (!open) setViewingEntry(null);
        }}
        onSave={handleUpdateEntry}
      />

      <ShiftHandoverDetailModal
        handover={viewingHandover}
        onOpenChange={(open) => {
          if (!open) setViewingHandover(null);
        }}
        onSave={handleUpdateHandover}
      />

      <ConfirmDialog
        open={acknowledgeConfirmOpen}
        onOpenChange={setAcknowledgeConfirmOpen}
        onConfirm={handleAcknowledgeHandover}
        tone="default"
        title="Acknowledge this handover?"
        description={`Confirms you've reviewed "${currentHandover.title}" from ${currentHandover.fromStaff}. This marks the handover as acknowledged.`}
        confirmLabel="Acknowledge"
      />
    </div>
  );
}
