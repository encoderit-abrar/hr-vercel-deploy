import Card from "@/components/shared/Card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export interface SettingsPanelProps {
  title: string;
  description?: string;
  children: ReactNode;
  onSave: () => void;
  saveLabel?: string;
  contentClassName?: string;
}

export default function SettingsPanel({
  title,
  description,
  children,
  onSave,
  saveLabel = "Save Changes",
  contentClassName,
}: SettingsPanelProps) {
  return (
    <Card padding="p-6" shadow={false} className="min-w-0 flex-1 gap-[30px]">
      <div className="flex flex-col gap-1">
        <h3 className="font-heading text-base font-semibold text-primary-navy-dark">
          {title}
        </h3>
        {description && <p className="text-[13px] text-info">{description}</p>}
      </div>

      <div className={cn("flex flex-col gap-[15px]", contentClassName)}>
        {children}
      </div>

      <Button type="button" variant="admin" className="w-full" onClick={onSave}>
        {saveLabel}
      </Button>
    </Card>
  );
}
