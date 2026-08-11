"use client";

import { CalendarClock, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { OpenShiftRequest } from "../data";
import OpenShiftCard from "./OpenShiftCard";

export interface ViewAllOpenShiftsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  shifts: OpenShiftRequest[];
  onEditShift: (shift: OpenShiftRequest) => void;
}

export default function ViewAllOpenShiftsModal({
  open,
  onOpenChange,
  shifts,
  onEditShift,
}: ViewAllOpenShiftsModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[85vh] w-[calc(100%-2rem)] flex-col gap-0 overflow-hidden rounded-[18px] border-none p-0 shadow-[0px_24px_70px_-12px_rgba(16,41,67,0.45)] sm:max-w-[640px]"
      >
        <div className="flex shrink-0 items-center gap-3.5 border-b border-border px-5 py-4 sm:px-6 sm:py-5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[11px] bg-primary text-primary-foreground">
            <CalendarClock className="size-[18px]" />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <DialogTitle className="font-outfit text-[18px] font-bold tracking-[-0.0167em] text-primary-navy-dark">
              Open Shifts
            </DialogTitle>
            <DialogDescription className="font-outfit text-[13px] text-muted-foreground">
              {shifts.length} shift{shifts.length === 1 ? "" : "s"} awaiting coverage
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

        <div className="grid grid-cols-1 gap-3 overflow-y-auto p-5 sm:grid-cols-2 sm:p-6">
          {shifts.map((shift) => (
            <OpenShiftCard key={shift.id} shift={shift} onEdit={onEditShift} />
          ))}

          {shifts.length === 0 && (
            <p className="col-span-full py-8 text-center font-outfit text-[13px] text-muted-foreground">
              No open shifts right now.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
