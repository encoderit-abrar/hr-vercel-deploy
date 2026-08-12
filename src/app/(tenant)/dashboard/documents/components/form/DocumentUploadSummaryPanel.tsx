import { CheckCircle2, File, Lightbulb } from "lucide-react";

import IconBox from "@/components/shared/IconBox";
import { UPLOAD_TIPS } from "../../data";
import type { DocumentFormValues } from "../../documentFormSchema";

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#EEF1F4] py-2.5 last:border-b-0 dark:border-border">
      <span className="font-outfit text-[12px] text-[#9AA6B4]">{label}</span>
      <span className="max-w-[55%] truncate text-right font-outfit text-[13px] font-semibold text-[#1C2E4A] dark:text-foreground">
        {value || "—"}
      </span>
    </div>
  );
}

export default function DocumentUploadSummaryPanel({ values }: { values: DocumentFormValues }) {
  const fileName = values.files[0]?.name;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2.5">
        <IconBox
          bgColor="bg-secondary/10"
          size="size-8 shrink-0 !rounded-[10px]"
          className="pointer-events-none text-secondary"
        >
          <File size={15} />
        </IconBox>
        <div className="flex flex-col">
          <span className="font-outfit text-[14px] font-bold text-primary-navy-dark">Document Preview</span>
          <span className="font-outfit text-[11.5px] text-[#9AA6B4]">Live preview</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-[16px] border border-border">
        <div className="flex flex-col gap-0.5 bg-primary-navy-dark p-4">
          <span className="font-outfit text-[13px] text-white/72">Document</span>
          <span className="truncate font-outfit text-[14px] font-semibold text-white">
            {fileName || values.documentTitle || values.documentName || "No file selected"}
          </span>
        </div>

        <div className="flex flex-col gap-0 px-4 py-2">
          <SummaryRow label="Owner" value={values.ownerName ? `${values.ownerName} · ${values.ownerType}` : ""} />
          <SummaryRow label="Category" value={values.category ?? ""} />
          <SummaryRow label="Visibility" value={values.visibility} />
          <SummaryRow
            label="Expiry"
            value={values.expiryTrackingEnabled ? (values.expiryDate ?? "") : "Not tracked"}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 rounded-[10px] border border-border bg-card p-3.5">
        <span className="flex items-center gap-1.5 font-outfit text-[12px] font-bold text-primary-navy-dark">
          <Lightbulb size={13} className="text-warning" />
          Upload Tips
        </span>
        <ul className="flex flex-col gap-1.5">
          {UPLOAD_TIPS.map((tip) => (
            <li key={tip} className="flex items-start gap-1.5 font-outfit text-[11.5px] text-muted-foreground">
              <CheckCircle2 size={12} className="mt-0.5 shrink-0 text-success" />
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
