"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";

import FieldShell from "@/components/shared/form/FieldShell";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import type { ChecklistItemValue } from "../../taskFormSchema";

export interface ChecklistFieldProps {
  value: ChecklistItemValue[];
  onChange: (value: ChecklistItemValue[]) => void;
}

export default function ChecklistField({ value, onChange }: ChecklistFieldProps) {
  const [draft, setDraft] = useState("");

  const addItem = () => {
    const label = draft.trim();
    if (!label) return;
    onChange([...value, { id: `chk-${Date.now()}`, label, done: false }]);
    setDraft("");
  };

  const toggleItem = (id: string) => {
    onChange(value.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  };

  const removeItem = (id: string) => {
    onChange(value.filter((item) => item.id !== id));
  };

  return (
    <FieldShell label="Checklist" required>
      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addItem();
            }
          }}
          placeholder="Add Checklist Item"
          className="h-[42px] flex-1 rounded-[10px] border border-border bg-card px-3.5 font-outfit text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring"
        />
        <button
          type="button"
          onClick={addItem}
          className="flex size-[42px] shrink-0 items-center justify-center rounded-[10px] bg-secondary text-white transition-colors hover:bg-secondary/90"
        >
          <Plus size={16} />
        </button>
      </div>

      {value.length > 0 && (
        <div className="mt-2.5 flex flex-col gap-2">
          {value.map((item) => (
            <div key={item.id} className="flex items-center gap-2.5 rounded-[10px] border border-border p-2.5">
              <Checkbox checked={item.done} onCheckedChange={() => toggleItem(item.id)} />
              <span
                className={cn(
                  "flex-1 font-outfit text-[12.5px]",
                  item.done ? "text-muted-foreground line-through" : "text-foreground",
                )}
              >
                {item.label}
              </span>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label={`Remove ${item.label}`}
                className="flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-critical-bg hover:text-critical"
              >
                <X size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </FieldShell>
  );
}
