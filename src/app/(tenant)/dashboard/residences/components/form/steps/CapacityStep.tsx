import { Bed, Clock, DoorOpen, Users } from "lucide-react";
import { Controller, type UseFormWatch } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import ModalSection from "@/components/shared/modal/ModalSection";
import {
  SERVICE_TYPE_OPTIONS,
  TIME_ZONE_OPTIONS,
  type ResidenceFormValues,
} from "../../../formSchema";
import BedStatBox from "../BedStatBox";
import type { StepProps } from "./BasicInfoStep";

export default function CapacityStep({
  control,
  register,
  errors,
  watch,
}: StepProps & { watch: UseFormWatch<ResidenceFormValues> }) {
  const totalBeds = Number(watch("totalBeds")) || 0;
  const availableBeds = Number(watch("availableBeds")) || 0;
  const occupied = Math.max(totalBeds - availableBeds, 0);

  return (
    <>
      <ModalSection
        icon={<Bed size={16} />}
        iconClassName="bg-success-bg text-success"
        title="Bed Capacity"
        description="Total beds and current availability for this residence."
        contentClassName="grid-cols-1 sm:grid-cols-1"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <BedStatBox
            icon={<Bed size={14} />}
            iconClassName="bg-[#EAF0F9] text-[#2A5DA6]"
            label={
              <>
                Total Capacity / Beds{" "}
                <span className="text-destructive">*</span>
              </>
            }
            unit="beds"
            inputProps={register("totalBeds")}
            error={errors.totalBeds?.message}
          />
          <BedStatBox
            icon={<DoorOpen size={14} />}
            iconClassName="bg-[#EAF6F0] text-[#3FA66D]"
            label="Available Beds"
            unit="open"
            inputProps={register("availableBeds")}
          />
          <BedStatBox
            icon={<Users size={14} />}
            iconClassName="bg-[#E4F3F2] text-secondary"
            label="Occupied Beds"
            unit="calculated"
            highlight
            readOnlyValue={String(occupied)}
          />
        </div>
        <p className="font-outfit text-[11.5px] text-muted-foreground">
          Occupied beds are calculated automatically from active client
          assignments (Total − Available).
        </p>
      </ModalSection>

      <ModalSection
        icon={<Clock size={16} />}
        iconClassName="bg-[#EAF0F9] text-[#2A5DA6]"
        title="Operations"
        description="Operating hours, time zone and service configuration."
      >
        <TextField
          label="Operating Hours"
          placeholder="24 Hours / Day"
          {...register("operatingHours")}
        />
        <Controller
          name="operationsTimeZone"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Time Zone"
              options={TIME_ZONE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <Controller
          name="serviceType"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Service Type"
              options={SERVICE_TYPE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
            />
          )}
        />
        <TextareaField
          label="Notes"
          placeholder="Overnight nursing on-call. New admissions reviewed weekly by the clinical lead."
          containerClassName="sm:col-span-2"
          {...register("operationsNotes")}
        />
      </ModalSection>
    </>
  );
}
