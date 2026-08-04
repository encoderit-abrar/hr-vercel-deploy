import React from "react";
import { IconProps } from "./MedicationIcon";

function StaffIcon({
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
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <circle cx="12" cy="10" r="2.5" />
      <path d="M7.5 18a4.5 4.5 0 0 1 9 0" />
    </svg>
  );
}

export default StaffIcon;
