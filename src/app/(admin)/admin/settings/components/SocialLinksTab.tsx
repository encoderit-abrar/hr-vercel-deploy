"use client";

import FacebookIcon from "@/components/icons/FacebookIcon";
import LinkdInIcon from "@/components/icons/LinkdInIcon";
import TwitterIcon from "@/components/icons/TwitterIcon";
import SwitchField from "@/components/shared/form/SwitchField";
import TextField from "@/components/shared/form/TextField";
import { useState } from "react";
import type { SocialLinks } from "../data";
import SettingsPanel from "./SettingsPanel";

export interface SocialLinksTabProps {
  value: SocialLinks;
  onSave: (next: SocialLinks) => void;
}

export default function SocialLinksTab({
  value,
  onSave,
}: SocialLinksTabProps) {
  const [draft, setDraft] = useState(value);

  const update = <K extends keyof SocialLinks>(
    key: K,
    fieldValue: SocialLinks[K],
  ) => setDraft((prev) => ({ ...prev, [key]: fieldValue }));

  return (
    <SettingsPanel
      title="Social Links"
      description="Shown in the public website footer"
      onSave={() => onSave(draft)}
    >
      <div className="flex flex-col gap-3 rounded-[10px] border border-border p-3.5">
        <TextField
          label="Facebook URL"
          leadingIcon={<FacebookIcon />}
          placeholder="https://facebook.com/yourpage"
          value={draft.facebookUrl}
          onChange={(e) => update("facebookUrl", e.target.value)}
        />
        <SwitchField
          label="Show Facebook Link"
          checked={draft.facebookVisible}
          onCheckedChange={(checked) => update("facebookVisible", checked)}
        />
      </div>

      <div className="flex flex-col gap-3 rounded-[10px] border border-border p-3.5">
        <TextField
          label="Twitter / X URL"
          leadingIcon={<TwitterIcon />}
          placeholder="https://x.com/yourhandle"
          value={draft.twitterUrl}
          onChange={(e) => update("twitterUrl", e.target.value)}
        />
        <SwitchField
          label="Show Twitter / X Link"
          checked={draft.twitterVisible}
          onCheckedChange={(checked) => update("twitterVisible", checked)}
        />
      </div>

      <div className="flex flex-col gap-3 rounded-[10px] border border-border p-3.5">
        <TextField
          label="LinkedIn URL"
          leadingIcon={<LinkdInIcon />}
          placeholder="https://linkedin.com/company/yourcompany"
          value={draft.linkedinUrl}
          onChange={(e) => update("linkedinUrl", e.target.value)}
        />
        <SwitchField
          label="Show LinkedIn Link"
          checked={draft.linkedinVisible}
          onCheckedChange={(checked) => update("linkedinVisible", checked)}
        />
      </div>
    </SettingsPanel>
  );
}
