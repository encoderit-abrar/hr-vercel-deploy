import Card from "@/components/shared/Card";
import type { OpenShiftRequest } from "../data";
import OpenShiftCard from "./OpenShiftCard";

const PREVIEW_COUNT = 2;

export interface OpenShiftsPanelProps {
  shifts: OpenShiftRequest[];
  onViewAll: () => void;
  onEditShift: (shift: OpenShiftRequest) => void;
}

export default function OpenShiftsPanel({ shifts, onViewAll, onEditShift }: OpenShiftsPanelProps) {
  const preview = shifts.slice(0, PREVIEW_COUNT);

  return (
    <Card padding="p-4" className="gap-3.5">
      <div className="flex items-center justify-between">
        <h3 className="font-outfit text-[16px] font-bold text-primary-navy-dark">
          Open Shifts
        </h3>
        <span className="rounded-full bg-secondary/10 px-2.5 py-1 font-outfit text-[11px] font-semibold text-secondary">
          {shifts.length} Available
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {preview.map((shift) => (
          <OpenShiftCard key={shift.id} shift={shift} onEdit={onEditShift} />
        ))}
      </div>

      {shifts.length > 0 && (
        <button
          type="button"
          onClick={onViewAll}
          className="self-center font-outfit text-[12.5px] font-semibold text-secondary transition-colors hover:underline"
        >
          View All Open Shifts
        </button>
      )}
    </Card>
  );
}
