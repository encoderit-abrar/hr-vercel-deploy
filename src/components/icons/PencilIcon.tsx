import React from "react";
import { IconProps } from "./MedicationIcon";

function PencilIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 3,
  ...props
}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M13.5 4.5 19.5 10.5 8 22H2v-6L13.5 4.5Z" />
      <path d="m12 6 6 6" />
    </svg>
  );
}

export default PencilIcon;
