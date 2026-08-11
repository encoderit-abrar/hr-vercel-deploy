import { Info, Plus, Trash2 } from "lucide-react";
import {
  Controller,
  useFieldArray,
  useWatch,
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from "react-hook-form";

import Tags from "@/components/shared/Tags";
import DateField from "@/components/shared/form/DateField";
import FileUploadField from "@/components/shared/form/FileUploadField";
import TextField from "@/components/shared/form/TextField";
import { Button } from "@/components/ui/button";
import type { StaffCertificationStatus } from "../../../data";
import {
  computeDocumentStatus,
  type StaffFormValues,
} from "../../../formSchema";
import StepHeading from "../StepHeading";
import type { StepProps } from "./PersonalInfoStep";

const STATUS_VARIANT: Record<StaffCertificationStatus, "success" | "warning" | "danger"> = {
  Valid: "success",
  Expiring: "warning",
  Expired: "danger",
};

const STATUS_LABEL: Record<StaffCertificationStatus, string> = {
  Valid: "VALID",
  Expiring: "EXPIRING SOON",
  Expired: "EXPIRED",
};

interface DocumentRowProps {
  index: number;
  control: Control<StaffFormValues>;
  register: UseFormRegister<StaffFormValues>;
  errors: FieldErrors<StaffFormValues>;
  onRemove: () => void;
}

function DocumentRow({ index, control, register, errors, onRemove }: DocumentRowProps) {
  const expiryDate = useWatch({ control, name: `documents.${index}.expiryDate` });
  const status = computeDocumentStatus(expiryDate);

  return (
    <div className="flex flex-col gap-4 rounded-[12px] border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <TextField
          label="Document Name"
          required
          placeholder="e.g., Criminal Record Check"
          error={errors.documents?.[index]?.name?.message}
          containerClassName="flex-1"
          {...register(`documents.${index}.name`)}
        />
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove document"
          className="mt-7 shrink-0 rounded-[8px] p-2 text-muted-foreground transition-colors hover:bg-critical/10 hover:text-critical"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Controller
          name={`documents.${index}.file`}
          control={control}
          render={({ field }) => (
            <FileUploadField
              label="Document File"
              accept="image/*,.pdf"
              hint="Image or PDF · up to 10MB"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
        <Controller
          name={`documents.${index}.expiryDate`}
          control={control}
          render={({ field }) => (
            <DateField
              label="Expiry Date"
              labelAction={
                status && (
                  <Tags variant={STATUS_VARIANT[status]} size="sm">
                    {STATUS_LABEL[status]}
                  </Tags>
                )
              }
              value={field.value ? new Date(field.value) : undefined}
              onChange={(date) => field.onChange(date ? date.toISOString().slice(0, 10) : "")}
            />
          )}
        />
      </div>
    </div>
  );
}

export default function ComplianceExpiryStep({ control, register, errors }: StepProps) {
  const { fields, append, remove } = useFieldArray({ control, name: "documents" });

  return (
    <>
      <StepHeading
        title="Compliance & Expiry Tracking"
        description="Upload required documents and certifications, and track their expiry dates."
      />

      <div className="flex items-start gap-2 rounded-[10px] bg-muted/50 p-3.5">
        <Info size={14} className="mt-0.5 shrink-0 text-muted-foreground" />
        <span className="font-outfit text-[12px] text-muted-foreground">
          Badges update automatically from the entered dates. &quot;Expiring
          Soon&quot; is flagged within 30 days of the expiry date.
        </span>
      </div>

      {fields.length === 0 && (
        <div className="rounded-[10px] border border-dashed border-border p-6 text-center">
          <p className="font-outfit text-[13px] text-muted-foreground">
            No documents added yet.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-4">
        {fields.map((docField, index) => (
          <DocumentRow
            key={docField.id}
            index={index}
            control={control}
            register={register}
            errors={errors}
            onRemove={() => remove(index)}
          />
        ))}
      </div>

      <Button
        type="button"
        variant="admin-outline"
        className="self-start"
        onClick={() =>
          append({ id: `doc-${Date.now()}`, name: "", file: [], expiryDate: "" })
        }
      >
        <Plus size={16} />
        Add Document
      </Button>
    </>
  );
}
