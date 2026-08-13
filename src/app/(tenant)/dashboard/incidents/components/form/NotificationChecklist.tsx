"use client";

import TextField from "@/components/shared/form/TextField";
import SwitchField from "@/components/shared/form/SwitchField";
import type { NotificationEntry } from "../../incidentFormSchema";

export interface NotificationChecklistProps {
  value: NotificationEntry[];
  onChange: (value: NotificationEntry[]) => void;
}

export default function NotificationChecklist({ value, onChange }: NotificationChecklistProps) {
  const update = (index: number, patch: Partial<NotificationEntry>) => {
    onChange(value.map((entry, i) => (i === index ? { ...entry, ...patch } : entry)));
  };

  return (
    <div className="flex flex-col gap-2.5 rounded-[16px] border border-border bg-card p-4">
      <div className="flex flex-col gap-0.5">
        <h3 className="font-outfit text-[13.5px] font-bold text-primary-navy-dark">Parties Notified</h3>
        <p className="font-outfit text-[12px] text-muted-foreground">
          Track who has been informed of this incident and when.
        </p>
      </div>

      {value.map((entry, index) => (
        <div key={entry.party} className="flex flex-col gap-2.5 rounded-[10px] border border-border p-3">
          <SwitchField
            label={entry.party}
            labelClassName="text-[12.5px]"
            checked={entry.notified}
            onCheckedChange={(checked) => update(index, { notified: checked })}
          />
          {entry.notified && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <TextField
                placeholder="Contact name (optional)"
                value={entry.contactName ?? ""}
                onChange={(e) => update(index, { contactName: e.target.value })}
              />
              <TextField
                type="date"
                value={entry.dateNotified ?? ""}
                onChange={(e) => update(index, { dateNotified: e.target.value })}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
