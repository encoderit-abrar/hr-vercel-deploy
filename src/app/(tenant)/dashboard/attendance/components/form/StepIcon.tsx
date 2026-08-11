export type StepIconName = "details" | "timeCorrection" | "reason" | "approval";

export type StepIconTone = "default" | "active" | "completed";

const TONE_STYLES: Record<StepIconTone, { bg: string; stroke: string }> = {
  default: { bg: "#EEF1F5", stroke: "#6B7C93" },
  active: { bg: "#1E3A5F", stroke: "#FFFFFF" },
  completed: { bg: "#E9F5EE", stroke: "#2E8C58" },
};

function IconGlyph({ name, stroke }: { name: StepIconName; stroke: string }) {
  const props = {
    stroke,
    strokeWidth: 1.33333,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  switch (name) {
    case "details":
      return (
        <>
          <path
            d="M16 22C19.3137 22 22 19.3137 22 16C22 12.6863 19.3137 10 16 10C12.6863 10 10 12.6863 10 16C10 19.3137 12.6863 22 16 22Z"
            {...props}
          />
          <path d="M16 12.667V16.0003L18 17.3337" {...props} />
        </>
      );
    case "timeCorrection":
      return (
        <>
          <path d="M16 21.333H22" {...props} />
          <path
            d="M19 10.3332C19.2652 10.0679 19.6249 9.91895 20 9.91895C20.1857 9.91895 20.3696 9.95553 20.5412 10.0266C20.7128 10.0977 20.8687 10.2018 21 10.3332C21.1313 10.4645 21.2355 10.6204 21.3066 10.792C21.3776 10.9635 21.4142 11.1474 21.4142 11.3332C21.4142 11.5189 21.3776 11.7028 21.3066 11.8744C21.2355 12.0459 21.1313 12.2018 21 12.3332L12.6667 20.6665L10 21.3332L10.6667 18.6665L19 10.3332Z"
            {...props}
          />
        </>
      );
    case "reason":
      return (
        <>
          <path
            d="M17.3332 9.33301H11.9998C11.6462 9.33301 11.3071 9.47348 11.057 9.72353C10.807 9.97358 10.6665 10.3127 10.6665 10.6663V21.333C10.6665 21.6866 10.807 22.0258 11.057 22.2758C11.3071 22.5259 11.6462 22.6663 11.9998 22.6663H19.9998C20.3535 22.6663 20.6926 22.5259 20.9426 22.2758C21.1927 22.0258 21.3332 21.6866 21.3332 21.333V13.333L17.3332 9.33301Z"
            {...props}
          />
          <path d="M17.3335 9.33301V13.333H21.3335" {...props} />
          <path d="M14 16.667H18M14 19.3337H16.6667" {...props} />
        </>
      );
    case "approval":
      return (
        <>
          <path
            d="M22.6668 15.3863V15.9996C22.666 17.4372 22.2005 18.836 21.3397 19.9875C20.4789 21.1389 19.269 21.9812 17.8904 22.3889C16.5118 22.7965 15.0383 22.7475 13.6898 22.2493C12.3413 21.7511 11.1899 20.8303 10.4075 19.6243C9.62501 18.4183 9.25336 16.9916 9.34795 15.5571C9.44254 14.1226 9.9983 12.7571 10.9323 11.6643C11.8664 10.5715 13.1287 9.80984 14.531 9.49301C15.9332 9.17619 17.4003 9.32114 18.7135 9.90625"
            {...props}
          />
          <path d="M22.6667 10.667L16 17.3403L14 15.3403" {...props} />
        </>
      );
    default:
      return null;
  }
}

export interface StepIconProps {
  name: StepIconName;
  tone?: StepIconTone;
}

export default function StepIcon({ name, tone = "default" }: StepIconProps) {
  const { bg, stroke } = TONE_STYLES[tone];

  return (
    <span className="relative inline-flex shrink-0">
      <svg width={32} height={32} viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="9" fill={bg} />
        <IconGlyph name={name} stroke={stroke} />
      </svg>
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
