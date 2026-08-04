import React from "react";
import { IconProps } from "./MedicationIcon";

function ColumnSortIcon({
  size = 13,
  color = "#2E4857",
  ...props
}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 13 13"
      fill="none"
      {...props}
    >
      <path
        d="M4.33329 8.66666H2.16663L5.41663 11.9167V1.08333H4.33329V8.66666ZM7.58329 2.70833V11.9167H8.66662V4.33333H10.8333L7.58329 1.08333V2.70833Z"
        fill={color}
      />
    </svg>
  );
}

export default ColumnSortIcon;
