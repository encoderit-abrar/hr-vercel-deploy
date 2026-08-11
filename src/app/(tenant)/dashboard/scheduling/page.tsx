"use client";

import { addMonths, addWeeks, format, parseISO, startOfWeek, subMonths, subWeeks } from "date-fns";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AlertSummaryCards from "./components/AlertSummaryCards";
import DayScheduleModal from "./components/DayScheduleModal";
import MonthlyScheduleCalendar from "./components/MonthlyScheduleCalendar";
import OpenShiftsPanel from "./components/OpenShiftsPanel";
import ScheduleDateNav from "./components/ScheduleDateNav";
import ScheduleListView from "./components/ScheduleListView";
import SchedulePopoverFilters, {
  EMPTY_SCHEDULE_FILTERS,
  type ScheduleFilterValues,
} from "./components/SchedulePopoverFilters";
import ShiftFormModal from "./components/form/ShiftFormModal";
import SwapRequestsPanel from "./components/SwapRequestsPanel";
import ViewAllOpenShiftsModal from "./components/ViewAllOpenShiftsModal";
import WeeklyScheduleGrid, { getWeekdays, type WeekDay } from "./components/WeeklyScheduleGrid";
import {
  DEFAULT_WEEK_START,
  OPEN_SHIFTS,
  SCHEDULE_ALERTS,
  SCHEDULE_ENTRIES,
  SWAP_REQUESTS,
  getEntriesFor,
  getEntriesForDate,
  type OpenShiftRequest,
  type ScheduleEntry,
  type SwapRequest,
} from "./data";
import {
  createEmptyShiftFormValues,
  openShiftToShiftFormValues,
  scheduleEntryToShiftFormValues,
  shiftFormValuesToOpenShiftRequest,
  shiftFormValuesToScheduleEntries,
  type ShiftFormValues,
} from "./shiftFormSchema";

type ScheduleView = "weekly" | "monthly" | "list";

const VIEW_OPTIONS: { id: ScheduleView; label: string }[] = [
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
  { id: "list", label: "List" },
];

interface DayModalState {
  title: string;
  entries: ScheduleEntry[];
}

type ShiftEditContext =
  | { type: "create" }
  | { type: "entry"; entryId: string }
  | { type: "openShift"; openShiftId: string };

interface ShiftModalState {
  mode: "create" | "edit";
  defaultValues: ShiftFormValues;
  context: ShiftEditContext;
}

export default function SchedulingPage() {
  const [view, setView] = useState<ScheduleView>("weekly");
  const [anchorDate, setAnchorDate] = useState(() => parseISO(DEFAULT_WEEK_START));
  const [filters, setFilters] = useState<ScheduleFilterValues>(EMPTY_SCHEDULE_FILTERS);
  const [dayModal, setDayModal] = useState<DayModalState | null>(null);
  const [swapRequests, setSwapRequests] = useState<SwapRequest[]>(SWAP_REQUESTS);
  const [viewAllOpenShifts, setViewAllOpenShifts] = useState(false);
  const [entries, setEntries] = useState<ScheduleEntry[]>(SCHEDULE_ENTRIES);
  const [openShifts, setOpenShifts] = useState<OpenShiftRequest[]>(OPEN_SHIFTS);
  const [shiftModal, setShiftModal] = useState<ShiftModalState | null>(null);

  const weekStart = useMemo(() => startOfWeek(anchorDate, { weekStartsOn: 1 }), [anchorDate]);
  const weekDays = useMemo(() => getWeekdays(weekStart), [weekStart]);

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchesResidence = filters.residence === "all" || entry.residence === filters.residence;
      const matchesRole = filters.role === "all" || entry.role === filters.role;
      const matchesStatus = filters.status === "all" || entry.status === filters.status;
      return matchesResidence && matchesRole && matchesStatus;
    });
  }, [entries, filters]);

  const weekEntries = useMemo(() => {
    const isoSet = new Set(weekDays.map((d) => d.iso));
    return filteredEntries.filter((entry) => isoSet.has(entry.date));
  }, [filteredEntries, weekDays]);

  const dateNavLabel =
    view === "monthly"
      ? format(anchorDate, "MMMM yyyy")
      : `${format(weekDays[0].date, "MMM d")} - ${format(weekDays[4].date, "MMM d, yyyy")}`;

  const handlePrev = () => {
    setAnchorDate((prev) => (view === "monthly" ? subMonths(prev, 1) : subWeeks(prev, 1)));
  };

  const handleNext = () => {
    setAnchorDate((prev) => (view === "monthly" ? addMonths(prev, 1) : addWeeks(prev, 1)));
  };

  const openWeekDayModal = (residence: string, day: WeekDay) => {
    setDayModal({
      title: `${residence} • ${format(day.date, "EEE d")}`,
      entries: getEntriesFor(entries, residence, day.iso),
    });
  };

  const openMonthDayModal = (date: Date) => {
    const iso = format(date, "yyyy-MM-dd");
    setDayModal({
      title: `All Residences • ${format(date, "EEE d")}`,
      entries: getEntriesForDate(entries, iso),
    });
  };

  const resolveSwap = (request: SwapRequest) => {
    setSwapRequests((prev) => prev.filter((r) => r.id !== request.id));
  };

  const openCreateShift = () => {
    setShiftModal({
      mode: "create",
      defaultValues: createEmptyShiftFormValues({
        shiftDate: format(weekDays[0]?.date ?? anchorDate, "yyyy-MM-dd"),
      }),
      context: { type: "create" },
    });
  };

  const openEditEntry = (entry: ScheduleEntry) => {
    setShiftModal({
      mode: "edit",
      defaultValues: scheduleEntryToShiftFormValues(entry),
      context: { type: "entry", entryId: entry.id },
    });
  };

  const openEditOpenShift = (shift: OpenShiftRequest) => {
    setShiftModal({
      mode: "edit",
      defaultValues: openShiftToShiftFormValues(shift),
      context: { type: "openShift", openShiftId: shift.id },
    });
  };

  const handleSaveShift = (values: ShiftFormValues) => {
    if (!shiftModal) return;
    const { context } = shiftModal;

    const existingEntryId = context.type === "entry" ? context.entryId : undefined;
    const newEntries = shiftFormValuesToScheduleEntries(values, existingEntryId);
    setEntries((prev) => {
      const base = existingEntryId ? prev.filter((e) => e.id !== existingEntryId) : prev;
      return [...newEntries, ...base];
    });

    const existingOpenId = context.type === "openShift" ? context.openShiftId : undefined;
    const openShiftResult = shiftFormValuesToOpenShiftRequest(values, existingOpenId);
    setOpenShifts((prev) => {
      const base = existingOpenId ? prev.filter((s) => s.id !== existingOpenId) : prev;
      return openShiftResult ? [openShiftResult, ...base] : base;
    });
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Staff Scheduling" wrap>
        <div className="flex items-center gap-1 rounded-[9px] bg-info-bg p-[3px]">
          {VIEW_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setView(option.id)}
              className={cn(
                "rounded-[7px] px-3.5 py-1.5 font-outfit text-[13px] font-medium transition-colors",
                view === option.id
                  ? "bg-card text-primary shadow-[0px_1px_2px_0px_rgba(16,42,67,0.08)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <ScheduleDateNav
          label={dateNavLabel}
          date={anchorDate}
          onSelectDate={setAnchorDate}
          onPrev={handlePrev}
          onNext={handleNext}
        />

        <SchedulePopoverFilters value={filters} onChange={setFilters} />

        <Button variant="admin" className="max-sm:flex-1" onClick={openCreateShift}>
          <Plus size={16} />
          Add New Record
        </Button>
      </PageHeading>

      <AlertSummaryCards alerts={SCHEDULE_ALERTS} />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1">
          {view === "weekly" && (
            <WeeklyScheduleGrid
              weekStart={weekStart}
              entries={weekEntries}
              onViewDay={openWeekDayModal}
              onEditEntry={openEditEntry}
            />
          )}
          {view === "monthly" && (
            <MonthlyScheduleCalendar
              month={anchorDate}
              entries={filteredEntries}
              onViewDay={openMonthDayModal}
            />
          )}
          {view === "list" && <ScheduleListView data={weekEntries} />}
        </div>

        <div className="flex w-full flex-col gap-4 lg:w-[320px] lg:shrink-0">
          <OpenShiftsPanel
            shifts={openShifts}
            onViewAll={() => setViewAllOpenShifts(true)}
            onEditShift={openEditOpenShift}
          />
          <SwapRequestsPanel
            requests={swapRequests}
            onApprove={resolveSwap}
            onDeny={resolveSwap}
          />
        </div>
      </div>

      <DayScheduleModal
        title={dayModal?.title ?? null}
        entries={dayModal?.entries ?? []}
        onOpenChange={(open) => {
          if (!open) setDayModal(null);
        }}
        onEditEntry={(entry) => {
          setDayModal(null);
          openEditEntry(entry);
        }}
      />

      <ViewAllOpenShiftsModal
        open={viewAllOpenShifts}
        onOpenChange={setViewAllOpenShifts}
        shifts={openShifts}
        onEditShift={(shift) => {
          setViewAllOpenShifts(false);
          openEditOpenShift(shift);
        }}
      />

      <ShiftFormModal
        open={shiftModal !== null}
        mode={shiftModal?.mode ?? "create"}
        defaultValues={shiftModal?.defaultValues ?? createEmptyShiftFormValues()}
        onOpenChange={(open) => {
          if (!open) setShiftModal(null);
        }}
        onSave={handleSaveShift}
      />
    </div>
  );
}
