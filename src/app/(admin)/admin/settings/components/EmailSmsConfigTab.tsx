"use client";

import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import { Send } from "lucide-react";
import { useState } from "react";
import {
  EMAIL_PROVIDER_OPTIONS,
  SMS_PROVIDER_OPTIONS,
  type EmailProvider,
  type EmailSmsSettings,
  type SmsProvider,
} from "../data";
import SettingsPanel from "./SettingsPanel";

export interface EmailSmsConfigTabProps {
  value: EmailSmsSettings;
  onSave: (next: EmailSmsSettings) => void;
}

function SubsectionHeading({
  title,
  action,
}: {
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-c-eee pb-2">
      <h4 className="font-outfit text-[13.5px] font-semibold text-primary-navy-dark">
        {title}
      </h4>
      {action}
    </div>
  );
}

export default function EmailSmsConfigTab({
  value,
  onSave,
}: EmailSmsConfigTabProps) {
  const [draft, setDraft] = useState(value);
  const [testEmailSent, setTestEmailSent] = useState(false);
  const [testSmsSent, setTestSmsSent] = useState(false);

  const update = <K extends keyof EmailSmsSettings>(
    key: K,
    fieldValue: EmailSmsSettings[K],
  ) => setDraft((prev) => ({ ...prev, [key]: fieldValue }));

  return (
    <SettingsPanel
      title="Email/SMS Configuration"
      description="Configure the provider the platform uses to send transactional email and SMS"
      onSave={() => onSave(draft)}
    >
      <SubsectionHeading
        title="Email"
        action={
          <button
            type="button"
            onClick={() => {
              setTestEmailSent(true);
              setTimeout(() => setTestEmailSent(false), 3000);
            }}
            className="flex items-center gap-1.5 text-[12.5px] font-semibold text-secondary hover:text-secondary-teal-hover"
          >
            <Send size={13} />
            {testEmailSent ? "Test email queued" : "Send Test Email"}
          </button>
        }
      />

      <SelectField
        label="Email Provider"
        options={EMAIL_PROVIDER_OPTIONS}
        value={draft.emailProvider}
        onValueChange={(next) => update("emailProvider", next as EmailProvider)}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField
          label="Sender Name"
          value={draft.senderName}
          onChange={(e) => update("senderName", e.target.value)}
        />
        <TextField
          label="Sender Email"
          type="email"
          value={draft.senderEmail}
          onChange={(e) => update("senderEmail", e.target.value)}
        />
      </div>

      <TextField
        label="Reply-To Email"
        type="email"
        value={draft.replyToEmail}
        onChange={(e) => update("replyToEmail", e.target.value)}
      />

      {draft.emailProvider === "SMTP" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            label="SMTP Host"
            value={draft.smtpHost}
            onChange={(e) => update("smtpHost", e.target.value)}
          />
          <TextField
            label="SMTP Port"
            inputMode="numeric"
            value={draft.smtpPort}
            onChange={(e) => update("smtpPort", e.target.value)}
          />
          <TextField
            label="SMTP Username"
            value={draft.smtpUsername}
            onChange={(e) => update("smtpUsername", e.target.value)}
          />
          <TextField
            label="SMTP Password"
            type="password"
            value={draft.smtpPassword}
            onChange={(e) => update("smtpPassword", e.target.value)}
          />
        </div>
      )}

      <SwitchField
        label="Enable Email Notifications"
        description="Turn off to pause all outgoing platform email"
        checked={draft.emailNotificationsEnabled}
        onCheckedChange={(checked) =>
          update("emailNotificationsEnabled", checked)
        }
        containerClassName="rounded-[10px] border border-border p-3.5"
      />

      <SubsectionHeading
        title="SMS"
        action={
          <button
            type="button"
            onClick={() => {
              setTestSmsSent(true);
              setTimeout(() => setTestSmsSent(false), 3000);
            }}
            className="flex items-center gap-1.5 text-[12.5px] font-semibold text-secondary hover:text-secondary-teal-hover"
          >
            <Send size={13} />
            {testSmsSent ? "Test SMS queued" : "Send Test SMS"}
          </button>
        }
      />

      <SelectField
        label="SMS Provider"
        options={SMS_PROVIDER_OPTIONS}
        value={draft.smsProvider}
        onValueChange={(next) => update("smsProvider", next as SmsProvider)}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField
          label="Account SID"
          value={draft.smsAccountSid}
          onChange={(e) => update("smsAccountSid", e.target.value)}
        />
        <TextField
          label="Auth Token"
          type="password"
          value={draft.smsAuthToken}
          onChange={(e) => update("smsAuthToken", e.target.value)}
        />
      </div>

      <TextField
        label="Sender ID / Phone Number"
        value={draft.smsSenderId}
        onChange={(e) => update("smsSenderId", e.target.value)}
      />

      <SwitchField
        label="Enable SMS Notifications"
        description="Turn off to pause all outgoing platform SMS"
        checked={draft.smsNotificationsEnabled}
        onCheckedChange={(checked) =>
          update("smsNotificationsEnabled", checked)
        }
        containerClassName="rounded-[10px] border border-border p-3.5"
      />
    </SettingsPanel>
  );
}
