import { MoreVertical, Pencil } from "lucide-react";

import Tags from "@/components/shared/Tags";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { OpenShiftRequest } from "../data";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export interface OpenShiftCardProps {
  shift: OpenShiftRequest;
  onEdit: (shift: OpenShiftRequest) => void;
}

export default function OpenShiftCard({ shift, onEdit }: OpenShiftCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onEdit(shift)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onEdit(shift);
        }
      }}
      className="w-full cursor-pointer rounded-[10px] border border-border p-3.5 text-left transition-colors hover:bg-muted/50"
    >
      <div className="flex items-start justify-between gap-2">
        <Tags variant="cyan" size="sm" shape="rounded">
          {shift.roleRequired.toUpperCase()}
        </Tags>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <button
                type="button"
                aria-label="More options"
                onClick={(event) => event.stopPropagation()}
                className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
              />
            }
          >
            <MoreVertical size={16} />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={(event) => {
                event.stopPropagation();
                onEdit(shift);
              }}
            >
              <Pencil className="size-3.5" />
              Edit
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <p className="mt-2.5 font-outfit text-[13.5px] font-bold text-primary-navy-dark">
        {formatDate(shift.date)} · {shift.startTime} - {shift.endTime}
      </p>
      <p className="mt-0.5 font-outfit text-[12px] text-muted-foreground">
        {shift.residence} · {shift.shiftPeriod}
      </p>
      <p className="mt-1.5 font-outfit text-[12px] font-semibold text-secondary">
        {shift.activeBids > 0 ? `${shift.activeBids} Active Bids` : "No bids yet"}
      </p>
    </div>
  );
}
