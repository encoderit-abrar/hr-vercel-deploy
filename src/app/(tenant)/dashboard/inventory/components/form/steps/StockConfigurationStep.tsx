"use client";

import { Controller, useWatch } from "react-hook-form";

import Tags from "@/components/shared/Tags";
import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import {
  INVENTORY_CLIENT_OPTIONS,
  INVENTORY_REMARK_TYPE_OPTIONS,
  INVENTORY_RESIDENCE_OPTIONS,
  INVENTORY_UNIT_OPTIONS,
} from "../../../data";
import StepHeading from "../StepHeading";
import type { StepProps } from "./ItemInformationStep";

const RESIDENCE_SELECT_OPTIONS = INVENTORY_RESIDENCE_OPTIONS.filter((option) => option.value !== "all");

const CLIENT_SELECT_OPTIONS = INVENTORY_CLIENT_OPTIONS.map((client) => ({
  value: client.id,
  label: `${client.name} · ${client.residence}`,
}));

export default function StockConfigurationStep({ control, register, errors, setValue }: StepProps) {
  const remarkType = useWatch({ control, name: "remarkType" });

  return (
    <>
      <StepHeading
        title="Stock Configuration"
        description="Assign the residence and set stock quantities."
      />

      <Controller
        name="residence"
        control={control}
        render={({ field }) => (
          <SelectField
            label="Residence"
            required
            placeholder="Select residence"
            options={RESIDENCE_SELECT_OPTIONS}
            value={field.value}
            onValueChange={field.onChange}
            error={errors.residence?.message}
          />
        )}
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Initial Quantity"
          required
          type="text"
          inputMode="numeric"
          placeholder="e.g. 450"
          error={errors.initialQuantity?.message}
          {...register("initialQuantity")}
        />
        <Controller
          name="unit"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Unit"
              required
              placeholder="Select unit"
              options={INVENTORY_UNIT_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.unit?.message}
            />
          )}
        />
      </div>

      <TextField
        label="Minimum Stock Threshold"
        required
        type="text"
        inputMode="numeric"
        placeholder="e.g. 100"
        helperText="System will create alerts when stock reaches this level."
        error={errors.minThreshold?.message}
        {...register("minThreshold")}
      />

      <TextField
        label="Maximum Stock Capacity"
        type="text"
        inputMode="numeric"
        placeholder="e.g. 600"
        {...register("maxCapacity")}
      />

      <div className="flex flex-col gap-4 border-t border-border pt-5">
        <div className="flex items-center gap-2">
          <span className="font-outfit text-[14.5px] font-extrabold text-primary">Remarks</span>
          <Tags variant="neutral" size="sm">Optional</Tags>
        </div>

        <Controller
          name="remarkType"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Remark Type"
              options={INVENTORY_REMARK_TYPE_OPTIONS}
              value={field.value}
              onValueChange={(value) => field.onChange(value)}
              containerClassName="max-w-[280px]"
            />
          )}
        />

        {remarkType === "Client Specific" ? (
          <Controller
            name="assignedClientId"
            control={control}
            render={({ field }) => (
              <SelectField
                label="Client"
                required
                placeholder="Select client"
                options={CLIENT_SELECT_OPTIONS}
                value={field.value}
                onValueChange={(value) => {
                  field.onChange(value);
                  const client = INVENTORY_CLIENT_OPTIONS.find((entry) => entry.id === value);
                  setValue("assignedClientName", client?.name ?? "");
                }}
                error={errors.assignedClientName?.message}
                helperText="This item will be reserved for the selected client only."
              />
            )}
          />
        ) : (
          <TextareaField
            label="Remarks"
            placeholder="Add important notes, restrictions, or special instructions for this inventory item."
            helperText="Remarks are saved with the item and shown when reviewing inventory details."
            {...register("remarkNote")}
          />
        )}
      </div>
    </>
  );
}
