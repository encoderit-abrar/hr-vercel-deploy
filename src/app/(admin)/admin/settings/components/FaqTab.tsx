"use client";

import TrashIcon from "@/components/icons/TrashIcon";
import SwitchField from "@/components/shared/form/SwitchField";
import TextareaField from "@/components/shared/form/TextareaField";
import TextField from "@/components/shared/form/TextField";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";
import type { FaqEntry } from "../data";
import SettingsPanel from "./SettingsPanel";

export interface FaqTabProps {
  value: FaqEntry[];
  onSave: (next: FaqEntry[]) => void;
}

export default function FaqTab({ value, onSave }: FaqTabProps) {
  const [draft, setDraft] = useState(value);

  const updateEntry = <K extends keyof FaqEntry>(
    id: string,
    key: K,
    fieldValue: FaqEntry[K],
  ) =>
    setDraft((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, [key]: fieldValue } : entry,
      ),
    );

  const removeEntry = (id: string) =>
    setDraft((prev) => prev.filter((entry) => entry.id !== id));

  const addEntry = () =>
    setDraft((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        question: "",
        answer: "",
        published: true,
      },
    ]);

  return (
    <SettingsPanel
      title="FAQ"
      description="Shown on the public pricing page's FAQ section"
      onSave={() => onSave(draft)}
    >
      {draft.map((entry, index) => (
        <div
          key={entry.id}
          className="flex flex-col gap-3 rounded-[10px] border border-border p-3.5"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-outfit text-[12.5px] font-semibold text-muted-foreground">
              FAQ {index + 1}
            </span>
            <button
              type="button"
              aria-label="Remove FAQ"
              onClick={() => removeEntry(entry.id)}
              className="text-muted-foreground transition-colors hover:text-critical"
            >
              <TrashIcon size={14} />
            </button>
          </div>

          <TextField
            label="Question"
            placeholder="e.g. Is there really a free trial?"
            value={entry.question}
            onChange={(e) => updateEntry(entry.id, "question", e.target.value)}
          />
          <TextareaField
            label="Answer"
            placeholder="Write the answer shown to visitors…"
            value={entry.answer}
            onChange={(e) => updateEntry(entry.id, "answer", e.target.value)}
          />
          <SwitchField
            label="Published"
            description="Visible on the public site when on"
            checked={entry.published}
            onCheckedChange={(checked) =>
              updateEntry(entry.id, "published", checked)
            }
          />
        </div>
      ))}

      <Button
        type="button"
        variant="admin-outline"
        className="w-full"
        onClick={addEntry}
      >
        <Plus size={16} />
        Add FAQ
      </Button>
    </SettingsPanel>
  );
}
