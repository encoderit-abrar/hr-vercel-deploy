"use client";

import { CalendarDays, FileOutput } from "lucide-react";
import { useState } from "react";

import Card from "@/components/shared/Card";
import SegmentedField from "@/components/shared/form/SegmentedField";
import SelectField from "@/components/shared/form/SelectField";
import SwitchField from "@/components/shared/form/SwitchField";
import TagInputField from "@/components/shared/form/TagInputField";
import TextareaField from "@/components/shared/form/TextareaField";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_REPORT_DATE_RANGE,
  REPORT_CATEGORY_OPTIONS,
  REPORT_CLIENT_OPTIONS,
  REPORT_EXPORT_FORMAT_OPTIONS,
  REPORT_RESIDENCE_OPTIONS,
  REPORT_SEVERITY_OPTIONS,
  REPORT_STAFF_OPTIONS,
  REPORT_STATUS_OPTIONS,
  REPORT_TYPE_OPTIONS,
} from "../data";

export interface GenerateReportCardProps {
  onGenerate: () => void;
}

export default function GenerateReportCard({ onGenerate }: GenerateReportCardProps) {
  const [reportType, setReportType] = useState(REPORT_TYPE_OPTIONS[0].value);
  const [residence, setResidence] = useState("all");
  const [client, setClient] = useState("all");
  const [staff, setStaff] = useState("all");
  const [status, setStatus] = useState("all");
  const [severity, setSeverity] = useState("all");
  const [category, setCategory] = useState("all");
  const [exportFormat, setExportFormat] = useState("PDF");
  const [scheduleEmail, setScheduleEmail] = useState(false);
  const [recipients, setRecipients] = useState<string[]>(["reports@acmecare.com"]);
  const [notes, setNotes] = useState("");

  return (
    <Card padding="p-0" className="gap-0">
      <div className="flex items-center gap-2.5 border-b border-border p-5">
        <FileOutput size={16} className="text-primary-navy-dark" />
        <h3 className="font-outfit text-[15px] font-bold text-primary-navy-dark">Generate Report</h3>
      </div>

      <div className="flex flex-col gap-3.5 p-5">
        <SelectField
          label="Report Type"
          options={REPORT_TYPE_OPTIONS}
          value={reportType}
          onValueChange={setReportType}
        />

        <div className="flex flex-col gap-1.5">
          <span className="font-outfit text-[12px] font-semibold text-muted-foreground uppercase">Date Range</span>
          <button
            type="button"
            className="flex h-[42px] items-center gap-2 rounded-[10px] border border-border bg-card px-3.5 font-outfit text-sm text-foreground transition-colors hover:bg-muted"
          >
            <CalendarDays size={15} className="shrink-0 text-muted-foreground" />
            {DEFAULT_REPORT_DATE_RANGE}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-x-3 gap-y-3.5 sm:grid-cols-2">
          <SelectField label="Residence" options={REPORT_RESIDENCE_OPTIONS} value={residence} onValueChange={setResidence} />
          <SelectField label="Client" options={REPORT_CLIENT_OPTIONS} value={client} onValueChange={setClient} />
          <SelectField label="Staff" options={REPORT_STAFF_OPTIONS} value={staff} onValueChange={setStaff} />
          <SelectField label="Status" options={REPORT_STATUS_OPTIONS} value={status} onValueChange={setStatus} />
          <SelectField label="Severity" options={REPORT_SEVERITY_OPTIONS} value={severity} onValueChange={setSeverity} />
          <SelectField label="Category" options={REPORT_CATEGORY_OPTIONS} value={category} onValueChange={setCategory} />
        </div>

        <div className="border-t border-border pt-3.5">
          <SegmentedField
            label="Export Format"
            options={REPORT_EXPORT_FORMAT_OPTIONS}
            value={exportFormat}
            onChange={setExportFormat}
          />
        </div>

        <div className="flex flex-col gap-3.5 border-t border-border pt-3.5">
          <SwitchField
            label="Schedule Email"
            checked={scheduleEmail}
            onCheckedChange={setScheduleEmail}
            switchClassName="data-checked:bg-secondary"
          />
          <TagInputField
            label="Recipients"
            value={recipients}
            onChange={setRecipients}
            placeholder="Add email…"
          />
        </div>

        <TextareaField
          label="Notes (optional)"
          placeholder="Add any additional notes for this report..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <div className="p-5 pt-0">
        <Button type="button" variant="secondary" className="w-full" onClick={onGenerate}>
          Generate Report
        </Button>
      </div>
    </Card>
  );
}
