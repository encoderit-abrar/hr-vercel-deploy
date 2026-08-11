"use client";

import { Controller } from "react-hook-form";

import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import StepHeading from "../StepHeading";
import type { StepProps } from "./MedicationInformationStep";

export default function SafetyCheckStep({ control, register }: StepProps) {
  return (
    <>
      <StepHeading
        title="Safety Check"
        description="Confirm the five rights before recording this dose."
      />

      <div className="rounded-[12px] border border-border bg-card p-3.5">
        <Controller
          name="safetyConfirmed"
          control={control}
          render={({ field }) => (
            <SwitchField
              label="Pre-administration verification"
              description="I confirm the checks below have been completed."
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
      </div>

      <div className="flex flex-col gap-3.5">
        <Controller
          name="identityVerified"
          control={control}
          render={({ field }) => (
            <div className="rounded-[12px] border border-border bg-card p-3.5">
              <SwitchField
                label="Patient identity verification"
                description="Resident confirmed by name and photo."
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </div>
          )}
        />
        <Controller
          name="medicationVerified"
          control={control}
          render={({ field }) => (
            <div className="rounded-[12px] border border-border bg-card p-3.5">
              <SwitchField
                label="Medication verification"
                description="Drug matches the prescribed order."
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </div>
          )}
        />
        <Controller
          name="dosageVerified"
          control={control}
          render={({ field }) => (
            <div className="rounded-[12px] border border-border bg-card p-3.5">
              <SwitchField
                label="Dosage verification"
                description="Dose and strength checked against MAR."
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </div>
          )}
        />
        <Controller
          name="routeVerified"
          control={control}
          render={({ field }) => (
            <div className="rounded-[12px] border border-border bg-card p-3.5">
              <SwitchField
                label="Route verification"
                description="Correct route of administration confirmed."
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </div>
          )}
        />
        <Controller
          name="timeVerified"
          control={control}
          render={({ field }) => (
            <div className="rounded-[12px] border border-border bg-card p-3.5">
              <SwitchField
                label="Time verification"
                description="Within the approved administration window."
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </div>
          )}
        />
      </div>

      <div className="flex flex-col gap-3 rounded-[12px] border border-border bg-card p-3.5">
        <span className="font-outfit text-[13px] font-semibold text-primary-navy-dark">
          Optional Health Checks
        </span>
        <p className="-mt-2 font-outfit text-[12px] text-muted-foreground">
          Record vitals captured at the time of administration.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <TextField
            label="Blood Pressure"
            placeholder="120/80"
            trailing={<span className="text-[11px]">mmHg</span>}
            {...register("bloodPressure")}
          />
          <TextField
            label="Heart Rate"
            placeholder="72"
            trailing={<span className="text-[11px]">bpm</span>}
            {...register("heartRate")}
          />
          <TextField
            label="Temperature"
            placeholder="98.6"
            trailing={<span className="text-[11px]">°F</span>}
            {...register("temperature")}
          />
          <TextField
            label="Blood Sugar"
            placeholder="98"
            trailing={<span className="text-[11px]">mg/dL</span>}
            {...register("bloodSugar")}
          />
        </div>
      </div>
    </>
  );
}
