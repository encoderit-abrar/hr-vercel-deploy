import React from "react";
import { IconProps } from "./MedicationIcon";

function TenantsIcon({
  size = 18,
  color = "currentColor",
  strokeWidth = 1.5,
  ...props
}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2.25 15.75H15.75" />
      <path d="M3.75 15.75V5.25L9 2.25L14.25 5.25V15.75" />
      <path d="M6.75 6.75H6.7575M11.25 6.75H11.2575M6.75 9.75H6.7575M11.25 9.75H11.2575M6.75 12.75H6.7575M11.25 12.75H11.2575" />
    </svg>
  );
}

export default TenantsIcon;
