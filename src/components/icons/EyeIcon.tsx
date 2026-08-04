import React from "react";
import { IconProps } from "./MedicationIcon";

function EyeIcon({
  size = 19,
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
      <path d="M1.63249 9.77551C1.56651 9.59777 1.56651 9.40225 1.63249 9.22451C2.27509 7.66639 3.36586 6.33417 4.76652 5.39672C6.16718 4.45928 7.81465 3.95883 9.50007 3.95883C11.1855 3.95883 12.833 4.45928 14.2336 5.39672C15.6343 6.33417 16.7251 7.66639 17.3677 9.22451C17.4336 9.40225 17.4336 9.59777 17.3677 9.77551C16.7251 11.3336 15.6343 12.6659 14.2336 13.6033C12.833 14.5407 11.1855 15.0412 9.50007 15.0412C7.81465 15.0412 6.16718 14.5407 4.76652 13.6033C3.36586 12.6659 2.27509 11.3336 1.63249 9.77551Z" />
      <path d="M9.5 11.875C10.8117 11.875 11.875 10.8117 11.875 9.5C11.875 8.18832 10.8117 7.125 9.5 7.125C8.18832 7.125 7.125 8.18832 7.125 9.5C7.125 10.8117 8.18832 11.875 9.5 11.875Z" />
    </svg>
  );
}

export default EyeIcon;
