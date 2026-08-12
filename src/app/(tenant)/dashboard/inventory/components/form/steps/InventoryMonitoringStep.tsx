"use client";

import { Bell, Check } from "lucide-react";
import { Controller, useWatch } from "react-hook-form";

import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import { cn } from "@/lib/utils";
import { INVENTORY_ALERT_OPTIONS } from "../../../data";
import StepHeading from "../StepHeading";
import type { StepProps } from "./ItemInformationStep";

export default function InventoryMonitoringStep({ control, register, errors }: StepProps) {
  const expiryTrackingEnabled = useWatch({ control, name: "expiryTrackingEnabled" });
  const alerts = useWatch({ control, name: "alerts" });

  return (
    <>
      <StepHeading
        title="Inventory Monitoring"
        description="Track expiry and configure automatic alerts."
      />

      <div className="flex flex-col gap-4 rounded-[14px] border border-border bg-card p-4">
        <Controller
          name="expiryTrackingEnabled"
          control={control}
          render={({ field }) => (
            <SwitchField
              label="Expiry Tracking"
              description="Enable expiry monitoring for this item."
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />

        <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
          <TextField
            label="Expiry Date"
            type="date"
            required={expiryTrackingEnabled}
            disabled={!expiryTrackingEnabled}
            error={errors.expiryDate?.message}
            {...register("expiryDate")}
          />
          <TextField
            label="Batch / Lot Number"
            placeholder="e.g. Lot #2234-A"
            {...register("lotOrBatch")}
          />
          <TextField
            label="Manufacturing Date"
            type="date"
            disabled={!expiryTrackingEnabled}
            {...register("manufacturingDate")}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-outfit text-[14.5px] font-bold text-primary-navy-dark">Automatic Alerts</span>
          <span className="font-outfit text-[12.5px] text-muted-foreground">
            Choose which alerts this item should trigger.
          </span>
        </div>

        <div className="flex flex-wrap gap-2 rounded-[14px] border border-[#DCEAF4] bg-[#F5FAFE] p-3.5 dark:border-[#1a2942] dark:bg-[#101b2c]">
          <Controller
            name="alerts"
            control={control}
            render={({ field }) => (
              <>
                {INVENTORY_ALERT_OPTIONS.map((option) => {
                  const selected = alerts?.includes(option.value);
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        field.onChange(
                          selected
                            ? field.value.filter((value: string) => value !== option.value)
                            : [...field.value, option.value],
                        )
                      }
                      className={cn(
                        "flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-outfit text-[12.5px] font-semibold transition-colors",
                        selected
                          ? "border-secondary bg-secondary/10 text-secondary"
                          : "border-border bg-card text-muted-foreground hover:border-secondary/40 hover:text-secondary",
                      )}
                    >
                      {selected ? <Check size={13} /> : <Bell size={13} />}
                      {option.label}
                    </button>
                  );
                })}
              </>
            )}
          />
        </div>
      </div>
    </>
  );
}
