"use client";

import ConfirmDialog from "@/components/shared/modal/ConfirmDialog";
import DateField from "@/components/shared/form/DateField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextareaField from "@/components/shared/form/TextareaField";
import Tags from "@/components/shared/Tags";
import { AlertTriangle } from "lucide-react";
import { useState } from "react";
import type { MaintenanceSettings } from "../data";
import SettingsPanel from "./SettingsPanel";

export interface MaintenanceModeTabProps {
  value: MaintenanceSettings;
  onSave: (next: MaintenanceSettings) => void;
}

export default function MaintenanceModeTab({
  value,
  onSave,
}: MaintenanceModeTabProps) {
  const [draft, setDraft] = useState(value);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const update = <K extends keyof MaintenanceSettings>(
    key: K,
    fieldValue: MaintenanceSettings[K],
  ) => setDraft((prev) => ({ ...prev, [key]: fieldValue }));

  return (
    <>
      <SettingsPanel
        title="Maintenance Mode"
        description="Temporarily block tenant access while you perform platform maintenance"
        onSave={() => onSave(draft)}
      >
        <div className="flex items-center justify-between gap-3 rounded-[10px] border border-border p-3.5">
          <span className="font-outfit text-[13.5px] font-medium text-foreground">
            Current Status
          </span>
          <Tags variant={value.enabled ? "danger" : "success"}>
            {value.enabled ? "Under Maintenance" : "Live"}
          </Tags>
        </div>

        <SwitchField
          label="Enable Maintenance Mode"
          description="Blocks tenant access platform-wide until turned off"
          checked={draft.enabled}
          onCheckedChange={(checked) => {
            if (checked) {
              setConfirmOpen(true);
              return;
            }
            update("enabled", false);
          }}
          containerClassName="rounded-[10px] border border-border p-3.5"
        />

        <TextareaField
          label="Maintenance Banner Message"
          helperText="Shown to locked-out users while maintenance mode is active"
          value={draft.message}
          onChange={(e) => update("message", e.target.value)}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <DateField
            label="Scheduled Start"
            value={draft.scheduledStart}
            onChange={(date) => update("scheduledStart", date)}
          />
          <DateField
            label="Scheduled End"
            value={draft.scheduledEnd}
            onChange={(date) => update("scheduledEnd", date)}
          />
        </div>

        <SwitchField
          label="Allow Super Admin Access During Maintenance"
          description="Lets Super Admins keep working while tenants are locked out"
          checked={draft.allowAdminAccess}
          onCheckedChange={(checked) => update("allowAdminAccess", checked)}
          containerClassName="rounded-[10px] border border-border p-3.5"
        />
      </SettingsPanel>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        onConfirm={() => update("enabled", true)}
        tone="danger"
        icon={<AlertTriangle className="size-5" />}
        title="Enable Maintenance Mode?"
        description="This will block access for every tenant on the platform (except Super Admins, if allowed below) once saved. Continue?"
        confirmLabel="Enable Maintenance Mode"
      />
    </>
  );
}
