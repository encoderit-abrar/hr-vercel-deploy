import React from "react";
import { IconProps } from "./MedicationIcon";

function RolesPermissionsIcon({
  size = 24,
  color = "currentColor",
  strokeWidth = 2,
  ...props
}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 2H14" />
      <path d="M13.3333 4.66666H5.33334" />
      <path d="M13.3333 7.33334H5.33334" />
      <path d="M6.66666 12.6667H13.3333" />
      <path d="M5.33334 10H13.3333" />
      <path d="M2.66666 2V11.3333" />
      <path d="M2.66667 14C3.40305 14 4 13.4031 4 12.6667C4 11.9303 3.40305 11.3333 2.66667 11.3333C1.93029 11.3333 1.33334 11.9303 1.33334 12.6667C1.33334 13.4031 1.93029 14 2.66667 14Z" />
    </svg>
  );
}

export default RolesPermissionsIcon;
