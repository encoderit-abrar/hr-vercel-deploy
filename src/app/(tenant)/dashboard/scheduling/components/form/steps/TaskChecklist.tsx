"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";
import { useFieldArray, type Control } from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import type { ShiftFormValues } from "../../../shiftFormSchema";

export interface TaskChecklistProps {
  control: Control<ShiftFormValues>;
  staffIndex: number;
}

export default function TaskChecklist({ control, staffIndex }: TaskChecklistProps) {
  const { fields, append, remove, update } = useFieldArray({
    control,
    name: `assignedStaff.${staffIndex}.checklist`,
  });
  const [draft, setDraft] = useState("");

  const addItem = () => {
    const label = draft.trim();
    if (!label) return;
    append({ id: `chk-${Date.now()}`, label, done: false });
    setDraft("");
  };

  return (
    <div className="flex flex-col gap-2">
      {fields.map((item, index) => (
        <div
          key={item.id}
          className="flex items-center gap-2.5 rounded-[9px] border border-border bg-card px-3 py-2.5"
        >
          <Checkbox
            checked={item.done}
            onCheckedChange={(checked) =>
              update(index, { ...item, done: checked === true })
            }
          />
          <span className="flex-1 font-outfit text-[13px] text-foreground">{item.label}</span>
          <button
            type="button"
            onClick={() => remove(index)}
            aria-label="Remove checklist item"
            className="shrink-0 text-muted-foreground transition-colors hover:text-critical"
          >
            <X size={14} />
          </button>
        </div>
      ))}

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              addItem();
            }
          }}
          placeholder="Add a checklist item…"
          className="h-9 flex-1 rounded-[9px] border border-border bg-card px-3 font-outfit text-[13px] text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"
        />
        <button
          type="button"
          onClick={addItem}
          className="flex items-center gap-1.5 rounded-[8px] border border-dashed border-secondary/40 bg-secondary/5 px-3 py-2 font-outfit text-[12.5px] font-semibold text-secondary transition-colors hover:bg-secondary/10"
        >
          <Plus size={14} />
          Add checklist item
        </button>
      </div>
    </div>
  );
}
