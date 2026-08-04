import React from "react";
import { IconProps } from "./MedicationIcon";

function ReportsAnalyticsIcon({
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
      <path d="M8 10.6667V14" />
      <path d="M10.6667 9.75934V14" />
      <path d="M13.3333 7.104V14" />
      <path d="M14.6667 2L8.90267 7.764C8.87171 7.79504 8.83492 7.81967 8.79442 7.83647C8.75393 7.85328 8.71051 7.86193 8.66667 7.86193C8.62282 7.86193 8.57941 7.85328 8.53891 7.83647C8.49842 7.81967 8.46163 7.79504 8.43067 7.764L6.236 5.56933C6.17349 5.50684 6.08872 5.47174 6.00034 5.47174C5.91195 5.47174 5.82718 5.50684 5.76467 5.56933L1.33334 10" />
      <path d="M2.66666 12.3087V14" />
      <path d="M5.33334 9.77066V14" />
    </svg>
  );
}

export default ReportsAnalyticsIcon;
