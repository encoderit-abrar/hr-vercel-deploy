export type StepIconName =
  | "shiftInfo"
  | "staffAssignment"
  | "openShift"
  | "recurring"
  | "notifications";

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
    case "shiftInfo":
      return (
        <>
          <path
            d="M20.6667 10.667H11.3333C10.597 10.667 10 11.2639 10 12.0003V21.3337C10 22.07 10.597 22.667 11.3333 22.667H20.6667C21.403 22.667 22 22.07 22 21.3337V12.0003C22 11.2639 21.403 10.667 20.6667 10.667Z"
            {...props}
          />
          <path d="M18.6667 9.33301V11.9997M13.3333 9.33301V11.9997M10 14.6663H22" {...props} />
        </>
      );
    case "staffAssignment":
      return (
        <>
          <path
            d="M19.3332 22V20.6667C19.3332 19.9594 19.0522 19.2811 18.5521 18.781C18.052 18.281 17.3737 18 16.6665 18H11.3332C10.6259 18 9.94765 18.281 9.44755 18.781C8.94746 19.2811 8.6665 19.9594 8.6665 20.6667V22"
            {...props}
          />
          <path
            d="M14.0002 15.3333C15.4729 15.3333 16.6668 14.1394 16.6668 12.6667C16.6668 11.1939 15.4729 10 14.0002 10C12.5274 10 11.3335 11.1939 11.3335 12.6667C11.3335 14.1394 12.5274 15.3333 14.0002 15.3333Z"
            {...props}
          />
          <path
            d="M23.3335 22.0002V20.6669C23.3331 20.0761 23.1364 19.5021 22.7744 19.0351C22.4124 18.5682 21.9056 18.2346 21.3335 18.0869"
            {...props}
          />
          <path
            d="M18.6665 10.0869C19.2401 10.2338 19.7485 10.5674 20.1116 11.0351C20.4747 11.5029 20.6717 12.0781 20.6717 12.6702C20.6717 13.2624 20.4747 13.8376 20.1116 14.3054C19.7485 14.7731 19.2401 15.1067 18.6665 15.2536"
            {...props}
          />
        </>
      );
    case "openShift":
      return (
        <>
          <path
            d="M15.9998 17.3337C16.7362 17.3337 17.3332 16.7367 17.3332 16.0003C17.3332 15.2639 16.7362 14.667 15.9998 14.667C15.2635 14.667 14.6665 15.2639 14.6665 16.0003C14.6665 16.7367 15.2635 17.3337 15.9998 17.3337Z"
            {...props}
          />
          <path
            d="M18.8267 13.1729C19.1986 13.5443 19.4936 13.9855 19.6949 14.4711C19.8962 14.9567 19.9998 15.4772 19.9998 16.0029C19.9998 16.5285 19.8962 17.049 19.6949 17.5346C19.4936 18.0202 19.1986 18.4614 18.8267 18.8329"
            {...props}
          />
          <path
            d="M13.1731 18.827C12.8012 18.4555 12.5062 18.0143 12.3049 17.5288C12.1036 17.0432 12 16.5227 12 15.997C12 15.4713 12.1036 14.9508 12.3049 14.4652C12.5062 13.9796 12.8012 13.5385 13.1731 13.167"
            {...props}
          />
          <path
            d="M20.7134 11.2871C21.9632 12.5373 22.6653 14.2327 22.6653 16.0004C22.6653 17.7682 21.9632 19.4636 20.7134 20.7138"
            {...props}
          />
          <path
            d="M11.2869 20.7138C10.0371 19.4636 9.33496 17.7682 9.33496 16.0004C9.33496 14.2327 10.0371 12.5373 11.2869 11.2871"
            {...props}
          />
        </>
      );
    case "recurring":
      return (
        <>
          <path d="M19.3335 8.66699L22.0002 11.3337L19.3335 14.0003" {...props} />
          <path
            d="M10 15.333V13.9997C10 13.2924 10.281 12.6142 10.781 12.1141C11.2811 11.614 11.9594 11.333 12.6667 11.333H22"
            {...props}
          />
          <path d="M12.6667 23.3333L10 20.6667L12.6667 18" {...props} />
          <path
            d="M22 16.667V18.0003C22 18.7076 21.719 19.3858 21.219 19.8859C20.7189 20.386 20.0406 20.667 19.3333 20.667H10"
            {...props}
          />
        </>
      );
    case "notifications":
      return (
        <>
          <path
            d="M20 13.333C20 12.2721 19.5786 11.2547 18.8284 10.5046C18.0783 9.75444 17.0609 9.33301 16 9.33301C14.9391 9.33301 13.9217 9.75444 13.1716 10.5046C12.4214 11.2547 12 12.2721 12 13.333C12 17.9997 10 19.333 10 19.333H22C22 19.333 20 17.9997 20 13.333Z"
            {...props}
          />
          <path
            d="M17.1533 22C17.0361 22.2021 16.8679 22.3698 16.6655 22.4864C16.4631 22.6029 16.2336 22.6643 16 22.6643C15.7664 22.6643 15.5369 22.6029 15.3345 22.4864C15.1321 22.3698 14.9639 22.2021 14.8467 22"
            {...props}
          />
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
