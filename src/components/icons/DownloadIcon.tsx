import React from "react";
import { IconProps } from "./MedicationIcon";

function DownloadIcon({
  size = 16,
  color = "currentColor",
  strokeWidth = 2,
  ...props
}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 19 19"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9.5 2.375v9.5m0 0 3.5625-3.5625M9.5 11.875 5.9375 8.3125" />
      <path d="M3.5625 13.4375v1.1875a1.1875 1.1875 0 0 0 1.1875 1.1875h9.5a1.1875 1.1875 0 0 0 1.1875-1.1875v-1.1875" />
    </svg>
  );
}

export default DownloadIcon;
