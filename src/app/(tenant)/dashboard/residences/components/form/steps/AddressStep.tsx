import { MapPin, Navigation } from "lucide-react";
import { Controller } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import ModalSection from "@/components/shared/modal/ModalSection";
import { COUNTRY_OPTIONS, TIME_ZONE_OPTIONS } from "../../../formSchema";
import type { StepProps } from "./BasicInfoStep";

export default function AddressStep({ control, register, errors }: StepProps) {
  return (
    <>
      <ModalSection
        icon={<MapPin size={16} />}
        title="Address"
        description="Physical location of the residence."
      >
        <TextField
          label="Street Address"
          required
          placeholder="1420 Lakeside Drive"
          error={errors.streetAddress?.message}
          containerClassName="sm:col-span-2"
          {...register("streetAddress")}
        />
        <TextField
          label="City"
          required
          placeholder="Portland"
          error={errors.city?.message}
          {...register("city")}
        />
        <TextField
          label="State / Region"
          required
          placeholder="Oregon"
          error={errors.state?.message}
          {...register("state")}
        />
        <TextField
          label="Postal Code"
          required
          placeholder="97035"
          error={errors.postalCode?.message}
          {...register("postalCode")}
        />
        <Controller
          name="country"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Country"
              required
              options={COUNTRY_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.country?.message}
            />
          )}
        />
      </ModalSection>

      <ModalSection
        icon={<Navigation size={16} />}
        title="GPS Coordinates & Geofence"
        description="Used for staff geofenced attendance and location checks."
      >
        <TextField
          label="Latitude"
          placeholder="45.5231"
          {...register("latitude")}
        />
        <TextField
          label="Longitude"
          placeholder="-122.6765"
          {...register("longitude")}
        />
        <Controller
          name="timeZone"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Time Zone"
              options={TIME_ZONE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              containerClassName="sm:col-span-2"
            />
          )}
        />
        <TextField
          label="Geofence Radius (meters)"
          helperText="Radius used to validate staff clock-in proximity."
          inputMode="numeric"
          {...register("geofenceRadius")}
        />
        <Controller
          name="enableGpsTracking"
          control={control}
          render={({ field }) => (
            <SwitchField
              label="Enable GPS Tracking"
              description="Require staff to be within the geofence to clock in."
              icon={<Navigation size={16} />}
              iconClassName="bg-[#EAF0F9] text-[#2A5DA6]"
              checked={field.value}
              onCheckedChange={field.onChange}
              containerClassName="rounded-[10px] border border-border p-3.5 sm:col-span-2"
            />
          )}
        />
      </ModalSection>
    </>
  );
}
