"use client";

import { Controller, type Control, type FieldErrors, type UseFormRegister, type UseFormSetValue } from "react-hook-form";

import SelectField from "@/components/shared/form/SelectField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import { INVENTORY_CATEGORY_OPTIONS, INVENTORY_ITEM_TYPE_OPTIONS } from "../../../data";
import type { InventoryItemFormValues } from "../../../inventoryItemFormSchema";
import StepHeading from "../StepHeading";

export interface StepProps {
  control: Control<InventoryItemFormValues>;
  register: UseFormRegister<InventoryItemFormValues>;
  errors: FieldErrors<InventoryItemFormValues>;
  setValue: UseFormSetValue<InventoryItemFormValues>;
}

const CATEGORY_SELECT_OPTIONS = INVENTORY_CATEGORY_OPTIONS.filter((option) => option.value !== "all");

export default function ItemInformationStep({ control, register, errors }: StepProps) {
  return (
    <>
      <StepHeading
        title="Item Information"
        description="Basic details that identify this inventory item."
      />

      <TextField
        label="Item Name"
        required
        placeholder="e.g. Nitrile Gloves (Large)"
        error={errors.name?.message}
        {...register("name")}
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Category"
              required
              placeholder="Select category"
              options={CATEGORY_SELECT_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.category?.message}
            />
          )}
        />
        <Controller
          name="itemType"
          control={control}
          render={({ field }) => (
            <SelectField
              label="Item Type"
              required
              placeholder="Select item type"
              options={INVENTORY_ITEM_TYPE_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={errors.itemType?.message}
            />
          )}
        />
      </div>

      <TextField
        label="SKU / Code"
        placeholder="e.g. INV-GLV-001"
        {...register("sku")}
      />

      <TextareaField
        label="Description"
        placeholder="Short description of this item, its use, and any handling notes."
        {...register("description")}
      />
    </>
  );
}
