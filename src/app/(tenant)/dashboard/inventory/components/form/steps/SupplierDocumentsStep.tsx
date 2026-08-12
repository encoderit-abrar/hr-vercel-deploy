"use client";

import { Controller } from "react-hook-form";

import FileUploadField from "@/components/shared/form/FileUploadField";
import TextField from "@/components/shared/form/TextField";
import TextareaField from "@/components/shared/form/TextareaField";
import StepHeading from "../StepHeading";
import type { StepProps } from "./ItemInformationStep";

export default function SupplierDocumentsStep({ control, register }: StepProps) {
  return (
    <>
      <StepHeading
        title="Supplier & Documents"
        description="Add supplier details and attach cost documents."
      />

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <TextField
          label="Supplier Name"
          placeholder="e.g. MedSupply Co."
          {...register("supplierName")}
        />
        <TextField
          label="Supplier Contact"
          placeholder="e.g. +1 (555) 018-2245"
          {...register("supplierContact")}
        />
        <TextField
          label="Cost Per Unit"
          placeholder="e.g. $0.42"
          {...register("costPerUnit")}
        />
      </div>

      <Controller
        name="receiptFiles"
        control={control}
        render={({ field }) => (
          <FileUploadField
            label="Receipt / Invoice Upload"
            hint="PDF, JPG, PNG · up to 10MB each"
            accept=".pdf,.jpg,.jpeg,.png"
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <TextareaField
        label="Supplier Notes"
        placeholder="Preferred supplier. Reorder in boxes of 100. Net-30 payment terms."
        {...register("supplierNotes")}
      />
    </>
  );
}
