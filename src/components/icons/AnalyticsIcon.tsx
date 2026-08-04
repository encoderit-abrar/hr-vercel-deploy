import React from "react";
import { IconProps } from "./MedicationIcon";

function AnalyticsIcon({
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
      <path d="M3 17 9 9l4 4 8-9" />
      <path d="M16 4h5v5" />
    </svg>
  );
}

export default AnalyticsIcon;
