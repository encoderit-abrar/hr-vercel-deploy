export type StepIconName =
  | "context"
  | "careDetails"
  | "checklist"
  | "importantNotes";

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
    case "context":
      return (
        <>
          <path
            d="M10 13.9997L16 9.33301L22 13.9997V21.333C22 21.6866 21.8595 22.0258 21.6095 22.2758C21.3594 22.5259 21.0203 22.6663 20.6667 22.6663H11.3333C10.9797 22.6663 10.6406 22.5259 10.3905 22.2758C10.1405 22.0258 10 21.6866 10 21.333V13.9997Z"
            {...props}
          />
          <path d="M14 22.6667V16H18V22.6667" {...props} />
        </>
      );
    case "careDetails":
      return (
        <path
          d="M21.8931 11.0736C21.5526 10.7329 21.1483 10.4627 20.7033 10.2783C20.2584 10.0939 19.7814 9.99902 19.2998 9.99902C18.8181 9.99902 18.3412 10.0939 17.8962 10.2783C17.4512 10.4627 17.0469 10.7329 16.7064 11.0736L15.9998 11.7802L15.2931 11.0736C14.9525 10.733 14.5482 10.4629 14.1033 10.2786C13.6583 10.0942 13.1814 9.99938 12.6998 9.99938C12.2181 9.99938 11.7412 10.0942 11.2963 10.2786C10.8513 10.4629 10.447 10.733 10.1064 11.0736C9.76586 11.4141 9.49571 11.8184 9.3114 12.2634C9.12709 12.7084 9.03223 13.1853 9.03223 13.6669C9.03223 14.1485 9.12709 14.6254 9.3114 15.0704C9.49571 15.5154 9.76586 15.9197 10.1064 16.2602L15.9998 22.1536L21.8931 16.2602C22.2338 15.9197 22.504 15.5155 22.6884 15.0705C22.8727 14.6255 22.9676 14.1486 22.9676 13.6669C22.9676 13.1852 22.8727 12.7083 22.6884 12.2633C22.504 11.8184 22.2338 11.4141 21.8931 11.0736Z"
          {...props}
        />
      );
    case "checklist":
      return (
        <>
          <path d="M14 15.3337L16 17.3337L22.6667 10.667" {...props} />
          <path
            d="M22 16V20.6667C22 21.0203 21.8595 21.3594 21.6095 21.6095C21.3594 21.8595 21.0203 22 20.6667 22H11.3333C10.9797 22 10.6406 21.8595 10.3905 21.6095C10.1405 21.3594 10 21.0203 10 20.6667V11.3333C10 10.9797 10.1405 10.6406 10.3905 10.3905C10.6406 10.1405 10.9797 10 11.3333 10H18.6667"
            {...props}
          />
        </>
      );
    case "importantNotes":
      return (
        <>
          <path
            d="M14.8595 10.5735L9.21286 20.0001C9.09644 20.2018 9.03484 20.4303 9.03418 20.6631C9.03353 20.896 9.09385 21.1249 9.20914 21.3272C9.32443 21.5294 9.49068 21.698 9.69133 21.816C9.89199 21.9341 10.1201 21.9976 10.3529 22.0001H21.6462C21.879 21.9976 22.1071 21.9341 22.3077 21.816C22.5084 21.698 22.6746 21.5294 22.7899 21.3272C22.9052 21.1249 22.9655 20.896 22.9649 20.6631C22.9642 20.4303 22.9026 20.2018 22.7862 20.0001L17.1395 10.5735C17.0207 10.3775 16.8533 10.2155 16.6537 10.1031C16.454 9.9907 16.2287 9.93164 15.9995 9.93164C15.7704 9.93164 15.5451 9.9907 15.3454 10.1031C15.1457 10.2155 14.9784 10.3775 14.8595 10.5735Z"
            {...props}
          />
          <path d="M16 14V16.6667M16 19.3333H16.0067" {...props} />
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
