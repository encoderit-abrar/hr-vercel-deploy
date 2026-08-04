import React from "react";
import { IconProps } from "./MedicationIcon";

function MoonIcon({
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
      <path d="M20 14.5a8.5 8.5 0 1 1-8.34-10.34A6.5 6.5 0 0 0 20 14.5Z" />
    </svg>
  );
}

export default MoonIcon;
