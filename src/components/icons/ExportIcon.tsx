import React from "react";
import { IconProps } from "./MedicationIcon";

function ExportIcon({
  size = 16,
  color = "currentColor",
  strokeWidth = 2,
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M8.00016 8.66699V14.0003L5.3335 11.3337"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 13.9997L10.6667 11.333"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.92852 10.1795C2.38403 9.70322 1.95774 9.10683 1.6833 8.43748C1.40887 7.76813 1.2938 7.04414 1.3472 6.32268C1.4006 5.60123 1.621 4.90207 1.991 4.28041C2.36099 3.65876 2.87045 3.13164 3.47913 2.74068C4.08781 2.34971 4.77906 2.10562 5.49827 2.02766C6.21749 1.94971 6.94498 2.04003 7.6233 2.2915C8.30161 2.54296 8.91218 2.94869 9.40677 3.47663C9.90137 4.00457 10.2665 4.64028 10.4732 5.33353H11.6665C12.3146 5.33345 12.9452 5.54322 13.4641 5.93144C13.983 6.31966 14.3622 6.86547 14.545 7.48719C14.7279 8.10891 14.7045 8.77311 14.4783 9.38042C14.2522 9.98772 13.8355 10.5055 13.2905 10.8562"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default ExportIcon;
