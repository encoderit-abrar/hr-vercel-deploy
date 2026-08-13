"use client";

import { Plus } from "lucide-react";
import { useMemo, useState } from "react";

import PageHeading from "@/components/shared/PageHeading";
import { Button } from "@/components/ui/button";
import TaskCategorySummaryCard from "./components/TaskCategorySummaryCard";
import TaskStatCards from "./components/TaskStatCards";
import TaskStatusBreakdownCard from "./components/TaskStatusBreakdownCard";
import TaskDetailModal from "./components/detail/TaskDetailModal";
import TaskFormModal from "./components/form/TaskFormModal";
import TasksTabBar from "./components/TasksTabBar";
import TasksTable from "./components/TasksTable";
import TaskTrendCard from "./components/TaskTrendCard";
import {
  TASK_CATEGORY_COMPLETION,
  TASK_CATEGORY_SUMMARY,
  TASK_ENTRIES,
  TASK_STATS,
  TASK_STATUS_BREAKDOWN,
  TASK_TREND,
  TASK_TREND_CHANGE,
  type TaskEntry,
} from "./data";
import {
  applyChecklistAndNotes,
  createEmptyTaskFormValues,
  formValuesToTask,
  taskToFormValues,
  type NoteEntry,
  type TaskFormValues,
  type ChecklistItemValue,
} from "./taskFormSchema";

interface FormModalState {
  mode: "create" | "edit";
  defaultValues: TaskFormValues;
  editingTask?: TaskEntry;
}

export default function TaskManagementPage() {
  const [tasks, setTasks] = useState<TaskEntry[]>(TASK_ENTRIES);
  const [search, setSearch] = useState("");
  const [staffFilter, setStaffFilter] = useState("all");
  const [residenceFilter, setResidenceFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [viewingTask, setViewingTask] = useState<TaskEntry | null>(null);
  const [formModal, setFormModal] = useState<FormModalState | null>(null);

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchesSearch = !query || task.name.toLowerCase().includes(query) || task.assigneeName.toLowerCase().includes(query);
      const matchesStaff = staffFilter === "all" || task.assigneeName === staffFilter;
      const matchesResidence = residenceFilter === "all" || task.residence === residenceFilter;
      const matchesStatus = statusFilter === "all" || task.status === statusFilter;
      const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;
      return matchesSearch && matchesStaff && matchesResidence && matchesStatus && matchesPriority;
    });
  }, [tasks, search, staffFilter, residenceFilter, statusFilter, priorityFilter]);

  const pendingCount = useMemo(() => tasks.filter((task) => task.status === "Pending").length, [tasks]);

  const clearFilters = () => {
    setStaffFilter("all");
    setResidenceFilter("all");
    setStatusFilter("all");
    setPriorityFilter("all");
  };

  const openCreate = () => {
    setFormModal({ mode: "create", defaultValues: createEmptyTaskFormValues() });
  };

  const openEdit = (task: TaskEntry) => {
    setFormModal({ mode: "edit", defaultValues: taskToFormValues(task), editingTask: task });
  };

  const handleSave = (values: TaskFormValues, existing?: TaskEntry) => {
    const updated = formValuesToTask(values, existing);
    setTasks((prev) => (existing ? prev.map((entry) => (entry.id === existing.id ? updated : entry)) : [updated, ...prev]));
  };

  const handleDelete = (task: TaskEntry) => {
    setTasks((prev) => prev.filter((entry) => entry.id !== task.id));
  };

  const updateTaskFromDetail = (
    task: TaskEntry,
    checklist: ChecklistItemValue[],
    notesLog: NoteEntry[],
    complete: boolean,
  ) => {
    const updated = applyChecklistAndNotes(task, checklist, notesLog, { complete });
    setTasks((prev) => prev.map((entry) => (entry.id === task.id ? updated : entry)));
    setViewingTask(null);
  };

  return (
    <div className="flex flex-col gap-[15px] p-[15px]">
      <PageHeading title="Task Management">
        <Button variant="admin" onClick={openCreate}>
          <Plus size={16} />
          Add Task
        </Button>
      </PageHeading>

      <TaskStatCards stats={TASK_STATS} />

      <div className="flex flex-col items-stretch gap-[15px] lg:flex-row">
        <TaskCategorySummaryCard categories={TASK_CATEGORY_SUMMARY} completionPercent={TASK_CATEGORY_COMPLETION} />
        <TaskStatusBreakdownCard breakdown={TASK_STATUS_BREAKDOWN} />
        <TaskTrendCard points={TASK_TREND} change={TASK_TREND_CHANGE} />
      </div>

      <TasksTabBar
        search={search}
        onSearchChange={setSearch}
        staffFilter={staffFilter}
        onStaffFilterChange={setStaffFilter}
        residenceFilter={residenceFilter}
        onResidenceFilterChange={setResidenceFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        onClearFilters={clearFilters}
      />

      <TasksTable
        data={filteredTasks}
        pendingCount={pendingCount}
        onView={setViewingTask}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      <TaskDetailModal
        task={viewingTask}
        onOpenChange={(open) => {
          if (!open) setViewingTask(null);
        }}
        onSaveDraft={(task, checklist, notesLog) => updateTaskFromDetail(task, checklist, notesLog, false)}
        onSubmitTask={(task, checklist, notesLog) => updateTaskFromDetail(task, checklist, notesLog, true)}
      />

      <TaskFormModal
        open={formModal !== null}
        onOpenChange={(open) => {
          if (!open) setFormModal(null);
        }}
        mode={formModal?.mode ?? "create"}
        defaultValues={formModal?.defaultValues ?? createEmptyTaskFormValues()}
        editingTask={formModal?.editingTask}
        onSave={handleSave}
      />
    </div>
  );
}
