"use client";

import FileUploadField from "@/components/shared/form/FileUploadField";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import { useState } from "react";
import {
  DATE_FORMAT_OPTIONS,
  ITEMS_PER_PAGE_OPTIONS,
  SESSION_TIMEOUT_OPTIONS,
  TIMEZONE_OPTIONS,
  type GeneralSettings,
} from "../data";
import SettingsPanel from "./SettingsPanel";

export interface GeneralSettingsTabProps {
  value: GeneralSettings;
  onSave: (next: GeneralSettings) => void;
}

const LABEL_CLASS = "text-secondary";

export default function GeneralSettingsTab({
  value,
  onSave,
}: GeneralSettingsTabProps) {
  const [draft, setDraft] = useState(value);

  const update = <K extends keyof GeneralSettings>(
    key: K,
    fieldValue: GeneralSettings[K],
  ) => setDraft((prev) => ({ ...prev, [key]: fieldValue }));

  return (
    <SettingsPanel
      title="General Settings"
      description="Configure basic platform settings and preferences"
      onSave={() => onSave(draft)}
    >
      <FileUploadField
        label="Upload Platform Logo"
        labelClassName={LABEL_CLASS}
        hint="Images & PDF documents · up to 10MB each"
        value={draft.logoFile ? [draft.logoFile] : []}
        onChange={(files) => update("logoFile", files[0])}
      />

      <TextField
        label="Platform Address"
        labelClassName={LABEL_CLASS}
        value={draft.platformAddress}
        onChange={(e) => update("platformAddress", e.target.value)}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SelectField
          label="Default Timezone"
          labelClassName={LABEL_CLASS}
          options={TIMEZONE_OPTIONS}
          value={draft.timezone}
          onValueChange={(next) => update("timezone", next)}
        />
        <SelectField
          label="Date Format"
          labelClassName={LABEL_CLASS}
          options={DATE_FORMAT_OPTIONS}
          value={draft.dateFormat}
          onValueChange={(next) => update("dateFormat", next)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SelectField
          label="Items Per Page"
          labelClassName={LABEL_CLASS}
          options={ITEMS_PER_PAGE_OPTIONS}
          value={draft.itemsPerPage}
          onValueChange={(next) => update("itemsPerPage", next)}
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <SelectField
          label="Session Timeout"
          labelClassName={LABEL_CLASS}
          helperText="Automatically log out users after inactivity"
          options={SESSION_TIMEOUT_OPTIONS}
          value={draft.sessionTimeout}
          onValueChange={(next) => update("sessionTimeout", next)}
          containerClassName="sm:flex-1"
        />
        <SwitchField
          label="Require Email Verification"
          labelClassName={LABEL_CLASS}
          description="Require email verification for all users"
          checked={draft.requireEmailVerification}
          onCheckedChange={(checked) =>
            update("requireEmailVerification", checked)
          }
          containerClassName="sm:flex-1"
        />
      </div>

      <SwitchField
        label="Enable Two-Factor Authentication"
        labelClassName={LABEL_CLASS}
        description="Require 2FA for all Super Admin users"
        checked={draft.enableTwoFactorAuth}
        onCheckedChange={(checked) => update("enableTwoFactorAuth", checked)}
      />
    </SettingsPanel>
  );
}
