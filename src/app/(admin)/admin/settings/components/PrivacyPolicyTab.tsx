"use client";

import RichTextEditor from "@/components/shared/RichTextEditor";
import { useState } from "react";
import SettingsPanel from "./SettingsPanel";

export interface PrivacyPolicyTabProps {
  html: string;
  updatedAt: string;
  onSave: (html: string, updatedAt: string) => void;
}

function formatToday(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function PrivacyPolicyTab({
  html,
  updatedAt,
  onSave,
}: PrivacyPolicyTabProps) {
  const [draftHtml, setDraftHtml] = useState(html);

  return (
    <SettingsPanel
      title="Privacy Policy"
      description={`Shown on the public website · Last updated ${updatedAt}`}
      saveLabel="Publish Changes"
      onSave={() => onSave(draftHtml, formatToday())}
    >
      <RichTextEditor
        value={draftHtml}
        onChange={setDraftHtml}
        placeholder="Write the platform's privacy policy…"
        minHeight="320px"
      />
    </SettingsPanel>
  );
}
