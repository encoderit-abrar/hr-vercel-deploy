"use client";

import { Controller } from "react-hook-form";

import MultiSelectChips from "@/components/shared/form/MultiSelectChips";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TagInputField from "@/components/shared/form/TagInputField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { INCIDENT_RESIDENCE_FILTER_OPTIONS } from "../../../data";
import { CFS_STATUS_OPTIONS, INCIDENT_CLIENT_OPTIONS, INCIDENT_STAFF_OPTIONS } from "../../../incidentFormOptions";
import PersonPickerField from "../PersonPickerField";
import StepHeading from "../StepHeading";
import type { StepProps } from "./IncidentDetailsStep";

const RESIDENCE_OPTIONS = INCIDENT_RESIDENCE_FILTER_OPTIONS.filter((option) => option.value !== "all");

export default function LocationPeopleStep({ control, register, errors, setValue }: StepProps) {
  return (
    <>
      <StepHeading title="Location & People" description="Link the incident to a location, the people involved, and immediate response." />

      <Controller
        name="residence"
        control={control}
        render={({ field }) => (
          <SelectField
            label="Residence"
            required
            placeholder="Select residence"
            options={RESIDENCE_OPTIONS}
            value={field.value}
            onValueChange={field.onChange}
            error={errors.residence?.message}
          />
        )}
      />

      <Controller
        name="clientId"
        control={control}
        render={({ field }) => (
          <PersonPickerField
            label="Related Client"
            options={INCIDENT_CLIENT_OPTIONS}
            value={field.value}
            onSelect={(client) => {
              field.onChange(client?.id ?? "");
              setValue("clientName", client?.name ?? "");
            }}
          />
        )}
      />

      <div className="flex flex-col gap-4 rounded-[16px] border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <span className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">CFS Details</span>
          <span className="font-outfit text-[11.5px] text-muted-foreground">(optional)</span>
        </div>

        <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
          <TextField label="Child's I.D. Number" {...register("childIdNumber")} />
          <Controller
            name="cfsStatus"
            control={control}
            render={({ field }) => (
              <MultiSelectChips
                label="CFS Status"
                options={CFS_STATUS_OPTIONS}
                value={field.value ?? []}
                onChange={field.onChange}
                placeholder="Add status"
              />
            )}
          />
          <TextField label="Child Intervention Practitioner (CIP)" {...register("cipName")} />
          <TextField label="CIP Office" {...register("cipOffice")} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="reportedByStaffId"
          control={control}
          render={({ field }) => (
            <PersonPickerField
              label="Reported By Staff"
              required
              options={INCIDENT_STAFF_OPTIONS}
              value={field.value}
              error={errors.reportedByStaffId?.message}
              onSelect={(staff) => {
                field.onChange(staff?.id ?? "");
                setValue("reportedByStaffName", staff?.name ?? "");
              }}
            />
          )}
        />
        <Controller
          name="supervisorId"
          control={control}
          render={({ field }) => (
            <PersonPickerField
              label="Supervisor"
              options={INCIDENT_STAFF_OPTIONS}
              value={field.value}
              onSelect={(staff) => {
                field.onChange(staff?.id ?? "");
                setValue("supervisorName", staff?.name ?? "");
              }}
            />
          )}
        />
      </div>

      <Controller
        name="witnesses"
        control={control}
        render={({ field }) => (
          <TagInputField
            label="Witnesses — staff or residents present"
            value={field.value ?? []}
            onChange={field.onChange}
            placeholder="Type a name and press Enter…"
          />
        )}
      />

      <TextareaField
        label="Immediate Action Taken"
        placeholder="What was done right away in response to this incident?"
        {...register("immediateAction")}
      />

      <div className="flex flex-col gap-3 rounded-[16px] border border-border bg-card p-4">
        <Controller
          name="emergencyServicesContacted"
          control={control}
          render={({ field }) => (
            <SwitchField
              label="Emergency Services Contacted"
              description="Ambulance, police or fire services"
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
        <Controller
          name="familyNotified"
          control={control}
          render={({ field }) => (
            <SwitchField
              label="Family / Guardian Notified"
              description="Primary contact informed of the incident"
              checked={field.value}
              onCheckedChange={field.onChange}
            />
          )}
        />
      </div>
    </>
  );
}
