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

/**
 * The modal header's icon — a fixed teal badge with drop shadow, distinct
 * from the small per-step nav icons above (StepIcon), which change color by
 * tone/name. Figma node 547:9238's header icon (#14807B, boxShadow
 * rgba(20,128,123,.28)) never changes regardless of step or completion.
 *
 * The source SVG is an 84x84 canvas but the visible badge is only the 52x52
 * rect at (16,10) — the rest is empty margin reserved for the drop-shadow
 * blur. Rendered at its native 84x84 size (not scaled down to fit a small
 * container, which produced a tiny, blurry-looking icon) and windowed
 * through a 52x52 parent so the badge fills its slot while the shadow still
 * bleeds out naturally into the surrounding header padding.
 */
export function RecordAdministrationHeaderIcon() {
  return (
    <span className="relative block size-[52px]">
      <svg
        width="84"
        height="84"
        viewBox="0 0 84 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -top-2.5 -left-4 !size-[84px] max-w-none"
      >
      <g filter="url(#filter0_d_547_9065)">
        <rect x="16" y="10" width="52" height="52" rx="15" fill="#14807B" />
        <path
          d="M40.3751 45.2084L51.2084 34.3751C51.7518 33.7942 52.0481 33.0249 52.0349 32.2296C52.0216 31.4343 51.6998 30.6752 51.1373 30.1128C50.5749 29.5504 49.8159 29.2285 49.0206 29.2153C48.2253 29.202 47.456 29.4984 46.8751 30.0417L36.0417 40.8751C35.4984 41.456 35.202 42.2253 35.2153 43.0206C35.2285 43.8159 35.5504 44.5749 36.1128 45.1373C36.6752 45.6998 37.4343 46.0216 38.2296 46.0349C39.0249 46.0481 39.7942 45.7518 40.3751 45.2084Z"
          stroke="white"
          strokeWidth="2.16667"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M38.208 32.208L45.7913 39.7913"
          stroke="white"
          strokeWidth="2.16667"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <filter id="filter0_d_547_9065" x="0" y="0" width="84" height="84" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
          <feOffset dy="6" />
          <feGaussianBlur stdDeviation="8" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.0784314 0 0 0 0 0.501961 0 0 0 0 0.482353 0 0 0 0.28 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_547_9065" />
          <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_547_9065" result="shape" />
        </filter>
      </defs>
      </svg>
    </span>
  );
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
