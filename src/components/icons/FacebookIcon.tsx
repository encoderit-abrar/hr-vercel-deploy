import { IconProps } from "./MedicationIcon";

export default function FacebookIcon({
  size = 16,
  color = "currentColor",
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 7 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M4.5 12.975V6.975H6.525L6.825 4.725H4.5V3.225C4.5 2.55 4.725 2.1 5.7 2.1H6.75V0.0750003C6.525 0.0750003 5.775 0 4.95 0C3.225 0 2.025 1.05 2.025 3V4.725H0V6.975H2.025V12.975H4.5Z"
        fill={color}
      />
    </svg>
  );
}
