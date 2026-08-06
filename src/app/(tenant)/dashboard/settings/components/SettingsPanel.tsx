import Card from "@/components/shared/Card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

export interface SettingsPanelProps {
  title: string;
  description?: string;
  children: ReactNode;
  onSave: () => void;
  onReset?: () => void;
  saveLabel?: string;
}

export default function SettingsPanel({
  title,
  description,
  children,
  onSave,
  onReset,
  saveLabel = "Save Changes",
}: SettingsPanelProps) {
  return (
    <Card padding="p-6" shadow={false} className="min-w-0 flex-1 gap-5">
      <div className="flex flex-col gap-1">
        <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
          {title}
        </h3>
        {description && (
          <p className="text-[13px] text-info">{description}</p>
        )}
      </div>

      <div className="flex flex-col gap-6">{children}</div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-c-eee pt-5">
        {onReset ? (
          <Button type="button" variant="admin-outline" onClick={onReset}>
            Reset to Defaults
          </Button>
        ) : (
          <span />
        )}
        <Button type="button" variant="admin" onClick={onSave}>
          <Check size={16} />
          {saveLabel}
        </Button>
      </div>
    </Card>
  );
}
