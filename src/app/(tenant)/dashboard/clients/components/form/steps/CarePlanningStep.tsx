import { Plus, X } from "lucide-react";
import { Controller } from "react-hook-form";

import FileUploadField from "@/components/shared/form/FileUploadField";
import TextareaField from "@/components/shared/form/TextareaField";
import StepHeading from "../StepHeading";
import type { StepProps } from "./BasicInfoStep";

interface NumberedListFieldProps {
  label: string;
  addLabel: string;
  value: string[];
  onChange: (value: string[]) => void;
}

function NumberedListField({ label, addLabel, value, onChange }: NumberedListFieldProps) {
  const updateItem = (index: number, next: string) => {
    onChange(value.map((item, i) => (i === index ? next : item)));
  };

  const removeItem = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="font-outfit text-[13px] font-medium text-foreground">{label}</span>
      <div className="flex flex-col gap-2">
        {value.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-2.5 rounded-[10px] border border-border bg-card px-3 py-1.5"
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted font-outfit text-[11px] font-semibold text-foreground">
              {index + 1}
            </span>
            <input
              type="text"
              value={item}
              onChange={(event) => updateItem(index, event.target.value)}
              className="flex-1 bg-transparent py-1.5 font-outfit text-[13px] text-foreground outline-none"
            />
            <button
              type="button"
              onClick={() => removeItem(index)}
              aria-label={`Remove item ${index + 1}`}
              className="shrink-0 text-muted-foreground transition-colors hover:text-critical"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...value, ""])}
        className="flex items-center gap-1.5 self-start font-outfit text-[12.5px] font-semibold text-secondary transition-colors hover:text-secondary-teal-hover"
      >
        <Plus size={14} />
        {addLabel}
      </button>
    </div>
  );
}

export default function CarePlanningStep({ control, register }: StepProps) {
  return (
    <>
      <StepHeading
        title="Care Planning"
        description="Capture service plan details, goals, outcomes, and progress notes."
      />

      <TextareaField
        label="Individual Service Plan"
        placeholder="Describe the individual service plan…"
        {...register("servicePlan")}
      />

      <Controller
        name="carePlanDocument"
        control={control}
        render={({ field }) => (
          <FileUploadField
            label="Upload Care Plan Document"
            accept=".pdf,.doc,.docx"
            hint="PDF or DOCX up to 10MB"
            maxSizeMB={10}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        name="goals"
        control={control}
        render={({ field }) => (
          <NumberedListField
            label="Goals"
            addLabel="Add Goal"
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        name="outcomes"
        control={control}
        render={({ field }) => (
          <NumberedListField
            label="Outcomes"
            addLabel="Add Outcome"
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <TextareaField
        label="Progress Notes"
        placeholder="Add progress notes…"
        {...register("progressNotes")}
      />
    </>
  );
}
