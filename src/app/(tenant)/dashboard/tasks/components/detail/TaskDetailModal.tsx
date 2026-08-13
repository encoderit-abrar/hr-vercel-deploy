"use client";

import { ClipboardList, FileText, MessageSquarePlus, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import Card from "@/components/shared/Card";
import TextareaField from "@/components/shared/form/TextareaField";
import { ModalBody } from "@/components/shared/modal/ModalBody";
import Modal from "@/components/shared/modal/Modal";
import ModalFooter from "@/components/shared/modal/ModalFooter";
import ModalHeader from "@/components/shared/modal/ModalHeader";
import Tags from "@/components/shared/Tags";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { TaskEntry } from "../../data";
import { taskToRecord, type FileEntry, type NoteEntry } from "../../taskFormSchema";

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export interface TaskDetailModalProps {
  task: TaskEntry | null;
  onOpenChange: (open: boolean) => void;
  onSaveDraft: (task: TaskEntry, checklist: { id: string; label: string; done: boolean }[], notesLog: NoteEntry[]) => void;
  onSubmitTask: (task: TaskEntry, checklist: { id: string; label: string; done: boolean }[], notesLog: NoteEntry[]) => void;
}

export default function TaskDetailModal({ task, onOpenChange, onSaveDraft, onSubmitTask }: TaskDetailModalProps) {
  const open = task !== null;
  const record = task ? taskToRecord(task) : null;

  const [checklist, setChecklist] = useState(record?.checklist ?? []);
  const [notesLog, setNotesLog] = useState<NoteEntry[]>(record?.notesLog ?? []);
  const [filesSnapshot, setFilesSnapshot] = useState<FileEntry[]>(record?.filesSnapshot ?? []);
  const [noteDraft, setNoteDraft] = useState("");
  const [taskId, setTaskId] = useState(task?.id);

  if (task && task.id !== taskId) {
    setTaskId(task.id);
    setChecklist(record?.checklist ?? []);
    setNotesLog(record?.notesLog ?? []);
    setFilesSnapshot(record?.filesSnapshot ?? []);
    setNoteDraft("");
  }

  if (!task || !record) return null;

  const completed = checklist.filter((item) => item.done).length;
  const percent = checklist.length > 0 ? Math.round((completed / checklist.length) * 100) : 0;

  const toggleItem = (id: string) => {
    setChecklist((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  };

  const addNote = () => {
    const text = noteDraft.trim();
    if (!text) return;
    setNotesLog((prev) => [{ authorName: "You", timestamp: "Just now", text }, ...prev]);
    setNoteDraft("");
  };

  const removeFile = (name: string) => {
    setFilesSnapshot((prev) => prev.filter((file) => file.name !== name));
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} size="lg" tall>
      <div className="flex min-h-0 flex-1 flex-col">
        <ModalHeader
          icon={<ClipboardList />}
          iconClassName="bg-secondary text-white"
          title="Task Details"
          description="Shows task details, assigned staff, checklist progress, documentation uploads, and notes/reminders."
        />

        <ModalBody>
          <div className="flex flex-col gap-4">
            <Card padding="p-5" className="gap-4">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Task Details</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">Assigned Staff</span>
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary/10 font-outfit text-[11px] font-bold text-secondary">
                      {initialsOf(record.assignedStaffNames[0] ?? task.assigneeName)}
                    </span>
                    <div className="flex flex-col">
                      <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
                        {record.assignedStaffNames[0] ?? task.assigneeName}
                      </span>
                      <span className="font-outfit text-[11px] text-muted-foreground">{record.assigneeRole || "—"}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">Residence</span>
                  <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">{record.residence}</span>
                  <span className="font-outfit text-[11px] text-muted-foreground">{record.residenceNote || "—"}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">Frequency</span>
                  <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">{record.frequency || "One-time"}</span>
                  <span className="font-outfit text-[11px] text-muted-foreground">{record.frequencyNote || "—"}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">Recurrence Settings</span>
                  <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">{record.rotation || "Not recurring"}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-outfit text-[11px] text-muted-foreground">
                      {record.endCondition ? `End condition: ${record.endCondition}` : "—"}
                    </span>
                    {record.recurringEnabled && (
                      <Tags variant="success" size="sm">
                        {record.statusLabel || "Active"}
                      </Tags>
                    )}
                  </div>
                </div>
              </div>
            </Card>

            <Card padding="p-5" className="gap-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Checklist Progress</h3>
                <span className="font-outfit text-[12px] font-semibold text-secondary">{percent}%</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-outfit text-[12px] text-muted-foreground">
                  {completed} of {checklist.length} items complete
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-secondary transition-[width]" style={{ width: `${percent}%` }} />
              </div>
              <div className="flex flex-col gap-2 pt-1">
                {checklist.map((item) => (
                  <div key={item.id} className="flex items-center gap-2.5 rounded-[10px] border border-border p-2.5">
                    <Checkbox checked={item.done} onCheckedChange={() => toggleItem(item.id)} />
                    <span className={cn("flex-1 font-outfit text-[12.5px]", item.done ? "text-muted-foreground line-through" : "text-foreground")}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card padding="p-5" className="gap-3">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Documentation Uploads</h3>
              <label className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[12px] border border-dashed border-border bg-muted/30 p-5 text-center transition-colors hover:bg-muted/50">
                <Upload size={18} className="text-muted-foreground" />
                <span className="font-outfit text-[13px] font-bold text-secondary">Upload Document or drag &amp; drop</span>
                <span className="font-outfit text-[11.5px] text-muted-foreground">PDF, JPG, PNG · Max 10MB</span>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setFilesSnapshot((prev) => [
                      ...prev,
                      {
                        name: file.name,
                        type: file.name.split(".").pop()?.toUpperCase() ?? "FILE",
                        size: `${(file.size / 1024).toFixed(0)} KB`,
                        uploadedDate: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit" }),
                      },
                    ]);
                  }}
                />
              </label>
              {filesSnapshot.length > 0 && (
                <div className="flex flex-col gap-2">
                  {filesSnapshot.map((file) => (
                    <div key={file.name} className="flex items-center gap-2.5 rounded-[10px] border border-border p-2.5">
                      <span
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-[9px] font-outfit text-[10px] font-bold text-white",
                          file.type === "PDF" ? "bg-critical" : "bg-muted-foreground",
                        )}
                      >
                        {file.type}
                      </span>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{file.name}</span>
                        <span className="font-outfit text-[11px] text-muted-foreground">
                          {file.size} · Uploaded {file.uploadedDate}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(file.name)}
                        aria-label={`Remove ${file.name}`}
                        className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-critical-bg hover:text-critical"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card padding="p-5" className="gap-3">
              <h3 className="font-outfit text-[13px] font-bold text-primary-navy-dark">Notes / Reminders</h3>
              <TextareaField
                placeholder="Add a note or reminder for this task…"
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
              />
              <Button type="button" variant="admin-outline" className="w-fit" onClick={addNote}>
                <MessageSquarePlus size={15} />
                Add Note
              </Button>
              {notesLog.length > 0 && (
                <div className="flex flex-col gap-2.5">
                  {notesLog.map((note, index) => (
                    <div key={`${note.timestamp}-${index}`} className="flex gap-2.5 rounded-[10px] border border-border bg-muted/20 p-3">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary/15 font-outfit text-[10px] font-bold text-secondary">
                        {initialsOf(note.authorName)}
                      </span>
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-outfit text-[12.5px] font-semibold text-primary-navy-dark">{note.authorName}</span>
                          <span className="font-outfit text-[11px] text-muted-foreground">{note.timestamp}</span>
                        </div>
                        <p className="font-outfit text-[12px] text-muted-foreground">{note.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </ModalBody>

        <ModalFooter
          right={
            <>
              <DialogClose render={<Button type="button" variant="admin-outline" />}>Cancel</DialogClose>
              <Button
                type="button"
                variant="admin-outline"
                onClick={() => onSaveDraft(task, checklist, notesLog)}
                className="border-transparent bg-[#F1F4F6] text-[#3A4A62] hover:bg-[#E3E8ED]"
              >
                Save Draft
              </Button>
              <Button type="button" variant="admin" onClick={() => onSubmitTask(task, checklist, notesLog)}>
                <FileText size={15} />
                Submit Task
              </Button>
            </>
          }
        />
      </div>
    </Modal>
  );
}
