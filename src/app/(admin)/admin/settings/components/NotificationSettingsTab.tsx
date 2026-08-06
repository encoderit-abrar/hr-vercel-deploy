"use client";

import SelectField from "@/components/shared/form/SelectField";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import {
  DIGEST_FREQUENCY_OPTIONS,
  type DigestFrequency,
  type NotificationSettings,
} from "../data";
import SettingsPanel from "./SettingsPanel";

export interface NotificationSettingsTabProps {
  value: NotificationSettings;
  onSave: (next: NotificationSettings) => void;
}

export default function NotificationSettingsTab({
  value,
  onSave,
}: NotificationSettingsTabProps) {
  const [draft, setDraft] = useState(value);

  const toggleChannel = (
    eventId: string,
    channel: "emailEnabled" | "inAppEnabled",
    checked: boolean,
  ) => {
    setDraft((prev) => ({
      ...prev,
      events: prev.events.map((event) =>
        event.id === eventId ? { ...event, [channel]: checked } : event,
      ),
    }));
  };

  return (
    <SettingsPanel
      title="Notification Settings"
      description="Choose which platform events notify Super Admins, and how"
      onSave={() => onSave(draft)}
    >
      <SelectField
        label="Digest Frequency"
        helperText="How often batched notifications are delivered"
        options={DIGEST_FREQUENCY_OPTIONS}
        value={draft.digestFrequency}
        onValueChange={(next) =>
          setDraft((prev) => ({
            ...prev,
            digestFrequency: next as DigestFrequency,
          }))
        }
      />

      <div className="flex flex-col gap-3">
        {draft.events.map((event) => (
          <div
            key={event.id}
            className="flex flex-col gap-3 rounded-[10px] border border-border p-3.5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex flex-col gap-0.5">
              <span className="font-outfit text-[13.5px] font-medium text-foreground">
                {event.label}
              </span>
              <span className="font-outfit text-[12.5px] text-muted-foreground">
                {event.description}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-5">
              <label className="flex items-center gap-2 font-outfit text-[12.5px] font-medium text-foreground">
                <Switch
                  checked={event.emailEnabled}
                  onCheckedChange={(checked) =>
                    toggleChannel(event.id, "emailEnabled", checked)
                  }
                />
                Email
              </label>
              <label className="flex items-center gap-2 font-outfit text-[12.5px] font-medium text-foreground">
                <Switch
                  checked={event.inAppEnabled}
                  onCheckedChange={(checked) =>
                    toggleChannel(event.id, "inAppEnabled", checked)
                  }
                />
                In-App
              </label>
            </div>
          </div>
        ))}
      </div>
    </SettingsPanel>
  );
}
