import React from "react";
import { IconProps } from "./MedicationIcon";

function FilterIcon({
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
      <path d="M4 4h16l-6.5 8v6l-3 2v-8L4 4Z" />
    </svg>
  );
}

export default FilterIcon;
