import React from "react";
import { IconProps } from "./MedicationIcon";

function FinancePayrollIcon({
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
      <path d="M3 7a2 2 0 0 1 2-2h11l4 4v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
      <path d="M16 5v4h4" />
      <circle cx="15" cy="14" r="2" />
    </svg>
  );
}

export default FinancePayrollIcon;
