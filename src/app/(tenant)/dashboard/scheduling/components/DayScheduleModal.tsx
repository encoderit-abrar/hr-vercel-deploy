"use client";

import { Users, X } from "lucide-react";

import Tags from "@/components/shared/Tags";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ScheduleEntry, ShiftStatus } from "../data";

const STATUS_VARIANT: Record<ShiftStatus, "success" | "danger" | "warning"> = {
  "On Shift": "success",
  Open: "danger",
  "On Leave": "warning",
};

export interface DayScheduleModalProps {
  title: string | null;
  entries: ScheduleEntry[];
  onOpenChange: (open: boolean) => void;
  onEditEntry: (entry: ScheduleEntry) => void;
}

export default function DayScheduleModal({
  title,
  entries,
  onOpenChange,
  onEditEntry,
}: DayScheduleModalProps) {
  const open = title !== null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[85vh] flex-col gap-0 overflow-hidden rounded-[18px] border-none p-0 shadow-[0px_24px_70px_-12px_rgba(16,41,67,0.45)] sm:max-w-[560px]"
      >
        <div className="flex shrink-0 items-center gap-3.5 border-b border-border px-6 py-5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[11px] bg-primary text-primary-foreground">
            <Users className="size-[18px]" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <DialogTitle className="font-outfit text-[18px] font-bold tracking-[-0.0167em] text-primary-navy-dark">
              {title}
            </DialogTitle>
            <DialogDescription className="font-outfit text-[13px] text-muted-foreground">
              {entries.length} staff scheduled for this day
            </DialogDescription>
          </div>
          <DialogClose
            render={
              <Button
                variant="outline"
                size="icon"
                className="size-8 shrink-0 rounded-[10px]"
              />
            }
          >
            <X className="size-4" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </div>

        <div className="flex flex-col gap-2.5 overflow-y-auto p-5">
          {entries.map((entry) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => onEditEntry(entry)}
              className="flex items-center justify-between gap-3 rounded-[10px] border border-border p-3.5 text-left transition-colors hover:bg-muted/50"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-full font-outfit text-[12px] font-semibold text-white"
                  style={{ backgroundColor: entry.avatarColor }}
                >
                  {entry.initials}
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
                    {entry.staffName}
                  </span>
                  <span className="truncate font-outfit text-[12px] text-muted-foreground">
                    {entry.role}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="font-outfit text-[12.5px] font-semibold text-foreground">
                  {entry.startTime} – {entry.endTime}
                </span>
                <Tags variant={STATUS_VARIANT[entry.status]} size="sm">
                  {entry.status.toUpperCase()}
                </Tags>
              </div>
            </button>
          ))}

          {entries.length === 0 && (
            <p className="py-8 text-center font-outfit text-[13px] text-muted-foreground">
              No staff scheduled for this day.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
