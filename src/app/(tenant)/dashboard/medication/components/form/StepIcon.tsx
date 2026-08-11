import { ClipboardCheck, FileText, Pill, ShieldCheck } from "lucide-react";

export type StepIconName = "medicationInformation" | "administrationDetails" | "safetyCheck" | "documentation";

export type StepIconTone = "default" | "active" | "completed";

const TONE_STYLES: Record<StepIconTone, { bg: string; stroke: string }> = {
  default: { bg: "#EEF1F5", stroke: "#6B7C93" },
  active: { bg: "#1E3A5F", stroke: "#FFFFFF" },
  completed: { bg: "#E9F5EE", stroke: "#2E8C58" },
};

const ICONS: Record<StepIconName, typeof Pill> = {
  medicationInformation: Pill,
  administrationDetails: ClipboardCheck,
  safetyCheck: ShieldCheck,
  documentation: FileText,
};

export interface StepIconProps {
  name: StepIconName;
  tone?: StepIconTone;
}

export default function StepIcon({ name, tone = "default" }: StepIconProps) {
  const { bg, stroke } = TONE_STYLES[tone];
  const Icon = ICONS[name];

  return (
    <span className="relative inline-flex shrink-0">
      <svg width={32} height={32} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="9" fill={bg} />
      </svg>
      <Icon size={16} color={stroke} strokeWidth={1.75} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      {tone === "completed" && (
        <svg
          width={13}
          height={13}
          viewBox="0 0 13 13"
          fill="none"
          className="absolute -top-[5px] -right-[1px]"
        >
          <rect width="13" height="13" rx="6.5" fill="#3FA66D" />
          <rect width="13" height="13" rx="6.5" stroke="#FBFCFD" strokeWidth="2" />
          <path
            d="M9.5 4.25L5.375 8.375L3.5 6.5"
            stroke="white"
            strokeWidth="0.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}
