"use client";

import Card from "@/components/shared/Card";
import SelectField from "@/components/shared/form/SelectField";
import { Button } from "@/components/ui/button";
import { LOG_STATUS_FILTER_OPTIONS, LOG_TYPE_FILTER_OPTIONS, RESIDENCE_FILTER_OPTIONS } from "../../communicationFormOptions";

export interface CommunicationLogsFilterBarProps {
  residence: string;
  onResidenceChange: (value: string) => void;
  type: string;
  onTypeChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  onApply: () => void;
}

export default function CommunicationLogsFilterBar({
  residence,
  onResidenceChange,
  type,
  onTypeChange,
  status,
  onStatusChange,
  onApply,
}: CommunicationLogsFilterBarProps) {
  return (
    <Card padding="p-4" className="flex-row flex-wrap items-end gap-3">
      <SelectField
        label="Residence Filter"
        options={RESIDENCE_FILTER_OPTIONS}
        value={residence}
        onValueChange={(v) => onResidenceChange(v ?? "all")}
        containerClassName="w-full sm:w-[180px]"
      />
      <SelectField
        label="Type"
        options={LOG_TYPE_FILTER_OPTIONS}
        value={type}
        onValueChange={(v) => onTypeChange(v ?? "all")}
        containerClassName="w-full sm:w-[160px]"
      />
      <SelectField
        label="Status"
        options={LOG_STATUS_FILTER_OPTIONS}
        value={status}
        onValueChange={(v) => onStatusChange(v ?? "all")}
        containerClassName="w-full sm:w-[160px]"
      />
      <Button type="button" variant="admin" onClick={onApply} className="w-full sm:w-auto">
        Apply
      </Button>
    </Card>
  );
}
