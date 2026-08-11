import { ArrowRight } from "lucide-react";
import { useWatch } from "react-hook-form";

import TextField from "@/components/shared/form/TextField";
import { formatTime12h } from "../../../manualEntryFormSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./AttendanceDetailsStep";

export default function TimeCorrectionStep({ control, register, errors }: StepProps) {
  const original = useWatch({ control, name: ["originalClockIn", "originalClockOut"] });
  const requested = useWatch({ control, name: ["requestedClockIn", "requestedClockOut"] });
  const [originalClockIn, originalClockOut] = original;
  const [requestedClockIn, requestedClockOut] = requested;

  const hasOriginal = Boolean(originalClockIn || originalClockOut);

  return (
    <>
      <StepHeading
        title="Time Correction"
        description="Adjust the recorded clock-in, clock-out and break times."
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Requested Clock-in Time"
          type="time"
          required
          helperText="Required when changing clock-in."
          error={errors.requestedClockIn?.message}
          {...register("requestedClockIn")}
        />
        <TextField
          label="Requested Clock-out Time"
          type="time"
          required
          helperText="Required when changing clock-out."
          error={errors.requestedClockOut?.message}
          {...register("requestedClockOut")}
        />
        <TextField
          label="Break Time"
          type="number"
          min={0}
          trailing={<span className="text-[12px]">minutes</span>}
          containerClassName="sm:col-span-2"
          {...register("breakMinutes")}
        />
      </div>

      <div className="overflow-hidden rounded-[12px] border border-border">
        <div className="border-b border-border bg-table-header-bg px-4 py-2.5">
          <span className="font-outfit text-[12px] font-semibold text-muted-foreground uppercase tracking-wide">
            Change Summary
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3 px-4 py-4">
          <div className="flex flex-col gap-1">
            <span className="font-outfit text-[11px] font-semibold text-muted-foreground uppercase">
              Before
            </span>
            <span className="font-outfit text-[13px] font-medium text-muted-foreground">
              {hasOriginal
                ? `${formatTime12h(originalClockIn)} – ${formatTime12h(originalClockOut)}`
                : "No existing record"}
            </span>
          </div>
          <ArrowRight size={16} className="text-muted-foreground" />
          <div className="flex flex-col gap-1">
            <span className="font-outfit text-[11px] font-semibold text-secondary uppercase">
              After
            </span>
            <span className="font-outfit text-[13px] font-semibold">
              <span className="mr-1 rounded-[5px] bg-secondary/10 px-1.5 py-0.5 text-secondary">
                {formatTime12h(requestedClockIn)}
              </span>
              –
              <span className="ml-1 rounded-[5px] bg-secondary/10 px-1.5 py-0.5 text-secondary">
                {formatTime12h(requestedClockOut)}
              </span>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
