export type StepIconName =
  | "personal"
  | "emergency"
  | "employment"
  | "residence"
  | "compliance"
  | "account";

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
    case "personal":
      return (
        <>
          <path
            d="M21.3332 22V20.6667C21.3332 19.9594 21.0522 19.2811 20.5521 18.781C20.052 18.281 19.3737 18 18.6665 18H13.3332C12.6259 18 11.9476 18.281 11.4476 18.781C10.9475 19.2811 10.6665 19.9594 10.6665 20.6667V22"
            {...props}
          />
          <path
            d="M16.0002 15.3333C17.4729 15.3333 18.6668 14.1394 18.6668 12.6667C18.6668 11.1939 17.4729 10 16.0002 10C14.5274 10 13.3335 11.1939 13.3335 12.6667C13.3335 14.1394 14.5274 15.3333 16.0002 15.3333Z"
            {...props}
          />
        </>
      );
    case "emergency":
      return (
        <>
          <path
            d="M16.0002 22.6663C19.6821 22.6663 22.6668 19.6816 22.6668 15.9997C22.6668 12.3178 19.6821 9.33301 16.0002 9.33301C12.3183 9.33301 9.3335 12.3178 9.3335 15.9997C9.3335 19.6816 12.3183 22.6663 16.0002 22.6663Z"
            {...props}
          />
          <path
            d="M16.0002 18.6663C17.4729 18.6663 18.6668 17.4724 18.6668 15.9997C18.6668 14.5269 17.4729 13.333 16.0002 13.333C14.5274 13.333 13.3335 14.5269 13.3335 15.9997C13.3335 17.4724 14.5274 18.6663 16.0002 18.6663Z"
            {...props}
          />
          <path d="M11.2866 11.2871L14.1133 14.1138" {...props} />
          <path d="M17.8867 17.8867L20.7134 20.7134" {...props} />
          <path d="M17.8867 14.1138L20.7134 11.2871" {...props} />
          <path d="M11.2866 20.7134L14.1133 17.8867" {...props} />
        </>
      );
    case "employment":
      return (
        <>
          <path
            d="M21.3335 12.667H10.6668C9.93045 12.667 9.3335 13.2639 9.3335 14.0003V20.667C9.3335 21.4034 9.93045 22.0003 10.6668 22.0003H21.3335C22.0699 22.0003 22.6668 21.4034 22.6668 20.667V14.0003C22.6668 13.2639 22.0699 12.667 21.3335 12.667Z"
            {...props}
          />
          <path
            d="M18.6668 22V11.3333C18.6668 10.9797 18.5264 10.6406 18.2763 10.3905C18.0263 10.1405 17.6871 10 17.3335 10H14.6668C14.3132 10 13.9741 10.1405 13.724 10.3905C13.474 10.6406 13.3335 10.9797 13.3335 11.3333V22"
            {...props}
          />
        </>
      );
    case "residence":
      return (
        <>
          <path
            d="M10 13.9997L16 9.33301L22 13.9997V21.333C22 21.6866 21.8595 22.0258 21.6095 22.2758C21.3594 22.5259 21.0203 22.6663 20.6667 22.6663H11.3333C10.9797 22.6663 10.6406 22.5259 10.3905 22.2758C10.1405 22.0258 10 21.6866 10 21.333V13.9997Z"
            {...props}
          />
          <path d="M14 22.6667V16H18V22.6667" {...props} />
        </>
      );
    case "compliance":
      return (
        <>
          <path
            d="M15.9998 22.6663C15.9998 22.6663 21.3332 19.9997 21.3332 15.9997V11.333L15.9998 9.33301L10.6665 11.333V15.9997C10.6665 19.9997 15.9998 22.6663 15.9998 22.6663Z"
            {...props}
          />
          <path d="M14 16.0003L15.3333 17.3337L18 14.667" {...props} />
        </>
      );
    case "account":
      return (
        <>
          <path
            d="M21.3335 10.667H10.6668C9.93045 10.667 9.3335 11.2639 9.3335 12.0003V20.0003C9.3335 20.7367 9.93045 21.3337 10.6668 21.3337H21.3335C22.0699 21.3337 22.6668 20.7367 22.6668 20.0003V12.0003C22.6668 11.2639 22.0699 10.667 21.3335 10.667Z"
            {...props}
          />
          <path d="M22.6668 12.667L16.0002 16.0003L9.3335 12.667" {...props} />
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
