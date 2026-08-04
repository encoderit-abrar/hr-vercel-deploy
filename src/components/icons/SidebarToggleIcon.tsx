import React from "react";
import { IconProps } from "./MedicationIcon";

function SidebarToggleIcon({
  size = 20,
  color = "currentColor",
  strokeWidth = 2,
  ...props
}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2.5 15.8333V4.16667" />
      <path d="M10.8333 5L5.83334 10L10.8333 15" />
      <path d="M5.83334 10H17.5" />
    </svg>
  );
}

export default SidebarToggleIcon;
